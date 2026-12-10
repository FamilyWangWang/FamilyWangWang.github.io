/* Reaktionen – Entropie: Mikrozustände / 熵：微观状态 / entropy: microstates (ES module).
   N gas particles (4, 10 or 40) in a box of two equal halves; at the start all are in the left half behind a wall.
   Without the wall they move freely (straight lines, elastic walls, small random kicks so the motion stays irregular).
   Macrostate n = number of particles on the left; it has W(n) = C(N, n) microstates out of 2^N; P(all left) = 1 / 2^N.
   The particle motion runs in the flat part (setInterval), so goals work without rendering.
   Schematic: the binomial distribution W(n)/2^N (outline) and the measured share of time for each n since the wall was removed.
   apply(cfg) keys: N, wall, reset, locked (any of 'N', 'wall')
   seen: 'open:<N>' when the wall is removed, 'back:<N>' when all N particles are on the left again after they had mixed,
         'long:<N>' after 8 s without wall. Registers window.Sims.entropy3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  n: L3('Zahl der Teilchen', '粒子数', 'Number of particles'), wall: L3('Trennwand', '隔板', 'Partition'),
  reset: L3('Alle nach links', '全部移到左边', 'All to the left'),
  ro: L3('links: {l} · rechts: {r} · W = {w} Mikrozustände · alle links: p = 1/{p} · beobachtet: {c}×', '左：{l} · 右：{r} · W = {w} 个微观状态 · 全在左边：p = 1/{p} · 观察到：{c} 次', 'left: {l} · right: {r} · W = {w} microstates · all on the left: p = 1/{p} · seen: {c}×'),
  axX: L3('Teilchen links', '左边的粒子数', 'particles on the left'), theo: L3('berechnet', '计算值', 'calculated'), meas: L3('gemessen', '测量值', 'measured'),
  hint: L3('Ziehen: drehen · linke Hälfte hell, rechte Hälfte dunkel', '拖动：旋转 · 左半边浅色，右半边深色', 'Drag: rotate · left half light, right half dark'),
  schem: L3('Verteilung', '分布', 'Distribution')
};
export const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const HX = 1, HY = 0.5, HZ = 0.5, R = 0.05;
const pow2 = n => n <= 30 ? String(2 ** n) : I18N.num(2 ** n / 10 ** Math.floor(Math.log10(2 ** n)), 1) + ' · 10' + String(Math.floor(Math.log10(2 ** n))).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const fmtW = w => w < 1e6 ? String(w) : I18N.num(w / 10 ** Math.floor(Math.log10(w)), 1) + ' · 10' + String(Math.floor(Math.log10(w))).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');

function makeFlat(init) {
  const st = Object.assign({ N: 4, wall: true, seen: [], locked: [], parts: [], nLeft: 0, hist: [], tOpen: 0, mixed: false, back: 0 }, init);
  let api = null, svg, readout, sN, tW, bR, timer = null, tick = 0;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function fill() {
    st.parts = [...Array(st.N)].map(() => {
      const v = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], l = Math.hypot(...v) || 1, sp = 1.6 + 0.8 * rnd();
      return { p: [-HX + R + rnd() * (HX - 2 * R), -HY + R + rnd() * (2 * HY - 2 * R), -HZ + R + rnd() * (2 * HZ - 2 * R)], v: v.map(c => c / l * sp) };
    });
    st.hist = Array(st.N + 1).fill(0); st.tOpen = 0; st.mixed = false; st.back = 0; st.nLeft = st.N;
  }
  function stepSim(dt) {
    const lim = [HX - R, HY - R, HZ - R];
    for (const q of st.parts) {
      for (let a = 0; a < 3; a++) {
        q.p[a] += q.v[a] * dt;
        if (q.p[a] > lim[a]) { q.p[a] = lim[a]; q.v[a] = -Math.abs(q.v[a]); }
        if (q.p[a] < -lim[a]) { q.p[a] = -lim[a]; q.v[a] = Math.abs(q.v[a]); }
      }
      if (st.wall) { // wall at x = 0: particles stay in their half
        if (q.p[0] > -R && q.v[0] > 0 && q.p[0] < 0) { q.p[0] = -R; q.v[0] = -q.v[0]; }
        if (q.p[0] < R && q.v[0] < 0 && q.p[0] > 0) { q.p[0] = R; q.v[0] = -q.v[0]; }
      }
      // small random kick, speed kept
      const sp = Math.hypot(...q.v); q.v = q.v.map(c => c + (rnd() - 0.5) * 0.6 * dt * sp); const s2 = Math.hypot(...q.v); q.v = q.v.map(c => c * sp / s2);
    }
    st.nLeft = st.parts.filter(q => q.p[0] < 0).length;
    if (!st.wall) {
      st.tOpen += dt; st.hist[st.nLeft] += dt;
      if (st.nLeft < st.N) st.mixed = true;
      else if (st.mixed) { st.mixed = false; st.back++; see('back:' + st.N); }
      if (st.tOpen > 8) see('long:' + st.N);
    }
  }
  function start() {
    if (timer) return;
    let last = performance.now();
    timer = setInterval(() => {
      if (!svg || !svg.isConnected) { clearInterval(timer); timer = null; return; }
      const now = performance.now(), dt = Math.min(0.06, (now - last) / 1000); last = now;
      for (let i = 0; i < 3; i++) stepSim(dt / 3);
      if (++tick % 4 === 0) update(); else if (api) api.changed();
    }, 30);
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    sN = Controls.segmented({ label: () => T(STR.n), value: st.N, options: [4, 10, 40].map(n => ({ value: n, label: () => String(n) })),
      onChange: v => { if (locked('N')) { sN.set(st.N); return; } st.N = v; st.wall = true; fill(); update(); } });
    tW = Controls.toggle({ label: () => T(STR.wall), value: st.wall, onChange: v => { if (locked('wall')) { tW.set(st.wall); return; } st.wall = v; if (!v) { see('open:' + st.N); st.hist = Array(st.N + 1).fill(0); st.tOpen = 0; st.mixed = false; st.back = 0; } update(); } });
    bR = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('wall')) return; st.wall = true; fill(); update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sN.el, tW.el, el('div', { class: 'lens-ctl' }, bR), readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), N = st.N, X0 = 24, W = 262, Y0 = 150, H = 124, bw = W / (N + 1);
    const th = [...Array(N + 1)].map((_, k) => binom(N, k) / 2 ** N), tot = st.tOpen || 1;
    const me = st.hist.map(h => h / tot), mx = Math.max(...th, ...(st.tOpen > 0.5 ? me : [0])) * 1.08;
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted);stroke-width:1.2' });
    for (let k = 0; k <= N; k++) {
      const x = X0 + bw * k;
      if (st.tOpen > 0.5) s.el('rect', { x: x + bw * 0.12, y: Y0 - H * me[k] / mx, width: bw * 0.76, height: H * me[k] / mx, style: 'fill:#2f6fae;fill-opacity:0.55' });
      s.el('rect', { x: x + bw * 0.12, y: Y0 - H * th[k] / mx, width: bw * 0.76, height: H * th[k] / mx, style: 'fill:none;stroke:#d0632c;stroke-width:1.2' });
      if (N <= 10 || k % 10 === 0) s.txt(x + bw / 2, Y0 + 12, String(k), 9.5, 'middle', 'var(--muted)', 600);
    }
    const xn = X0 + bw * (st.nLeft + 0.5);
    s.el('path', { d: `M${xn - 5},${Y0 + 22} L${xn},${Y0 + 15} L${xn + 5},${Y0 + 22} Z`, style: 'fill:#ffc928;stroke:#6a4a00;stroke-width:0.8' });
    s.txt(X0 + W, Y0 + 32, T(STR.axX), 9.5, 'end', 'var(--muted)', 600);
    s.el('rect', { x: X0 + 2, y: 8, width: 10, height: 8, style: 'fill:none;stroke:#d0632c;stroke-width:1.2' }); s.txt(X0 + 16, 15.5, T(STR.theo), 9.5, 'start', '#b4521f', 600);
    s.el('rect', { x: X0 + 92, y: 8, width: 10, height: 8, style: 'fill:#2f6fae;fill-opacity:0.55' }); s.txt(X0 + 106, 15.5, T(STR.meas), 9.5, 'start', '#2f6fae', 600);
  }
  function update() {
    sN.set(st.N); tW.set(st.wall);
    sN.el.style.display = locked('N') ? 'none' : '';
    tW.el.style.display = bR.style.display = locked('wall') ? 'none' : '';
    bR.textContent = T(STR.reset);
    readout.textContent = locked('wall') ? T(STR.ro).split(' · ').slice(0, 2).join(' · ').replace('{l}', st.nLeft).replace('{r}', st.N - st.nLeft) : T(STR.ro).replace('{l}', st.nLeft).replace('{r}', st.N - st.nLeft).replace('{w}', fmtW(binom(st.N, st.nLeft))).replace('{p}', pow2(st.N)).replace('{c}', st.back);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); fill(); update(); api = a; start(); },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      let refill = false;
      if ('N' in cfg && cfg.N !== st.N) { st.N = cfg.N; refill = true; }
      if ('wall' in cfg && cfg.wall !== st.wall) { st.wall = cfg.wall; if (st.wall) refill = true; }
      if (refill || st.parts.length !== st.N) fill();
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update(); start();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0, 0.95, 2.2), target: V(0, 0.4, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const S = 0.55, box = new THREE.Group(); box.position.set(0, 0.06 + HY * S, 0); box.scale.setScalar(S); scene.add(box);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.16, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  box.add(new THREE.Mesh(new THREE.BoxGeometry(2 * HX, 2 * HY, 2 * HZ), glass));
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2 * HX, 2 * HY, 2 * HZ)), new THREE.LineBasicMaterial({ color: 0x7d8893 }));
  box.add(edges);
  const floorL = new THREE.Mesh(new THREE.PlaneGeometry(HX, 2 * HZ), new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.9 }));
  floorL.rotation.x = -Math.PI / 2; floorL.position.set(-HX / 2, -HY + 0.002, 0); box.add(floorL);
  const floorR = new THREE.Mesh(new THREE.PlaneGeometry(HX, 2 * HZ), new THREE.MeshStandardMaterial({ color: 0x9aa6b2, roughness: 0.9 }));
  floorR.rotation.x = -Math.PI / 2; floorR.position.set(HX / 2, -HY + 0.002, 0); box.add(floorR);
  const wallM = new THREE.MeshStandardMaterial({ color: 0xd0632c, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(2 * HZ, 2 * HY), wallM); wall.rotation.y = Math.PI / 2; box.add(wall);
  const pg = new THREE.SphereGeometry(R, 18, 12), pm = new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.35 });
  const meshes = [];
  bench.onFrame(() => {
    const st = flat.state;
    while (meshes.length < st.parts.length) { const m = new THREE.Mesh(pg, pm); m.castShadow = true; box.add(m); meshes.push(m); }
    meshes.forEach((m, i) => { const q = st.parts[i]; m.visible = !!q; if (q) m.position.set(...q.p); });
    wall.visible = st.wall;
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.entropy3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
