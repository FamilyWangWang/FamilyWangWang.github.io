/* Funktionen – Federschwingung / 弹簧振动 / A spring oscillation (ES module).
   A weight (100, 200 or 400 g) hangs on a spring. It is pulled down by A centimetres and let go; a pen on the weight
   writes on a paper strip that runs past at a steady speed, so the motion draws its own graph y(t) = −A · cos(360° · t / T).
   The spring is chosen so that T = 1 s for 100 g; in general T = √(m / 100 g) s (T = 2π √(m / D)): four times the mass,
   twice the period – the amplitude does not change T. After a full run (6 s) the period is marked and shown.
   apply(cfg) keys: m (100 / 200 / 400), A (1…4 cm), t, reset (clears seen and the old curve), locked
   seen: 'run' (a full run), 'm:<m>', 'A:<A>' (values of each full run)
   Registers window.Sims.spring3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  m: { de: 'Masse m', zh: '质量 m', en: 'Mass m' },
  A: { de: 'Auslenkung A (nach unten ziehen)', zh: '振幅 A（向下拉）', en: 'Amplitude A (pull down)' },
  go: { de: '▶ Loslassen', zh: '▶ 松手', en: '▶ Let go' },
  info: { de: 'y = {y} cm · Periodendauer T = {T}', zh: 'y = {y} cm · 周期 T = {T}', en: 'y = {y} cm · period T = {T}' },
  open: { de: '? (erst loslassen)', zh: '?（先松手）', en: '? (let go first)' },
  tAx: { de: 't in s', zh: 't / s', en: 't in s' },
  yAx: { de: 'y in cm', zh: 'y / cm', en: 'y in cm' },
  schem: { de: 'Was der Stift aufschreibt', zh: '笔画出的曲线', en: 'What the pen writes' }
};
const TMAX = 6, YMAX = 5;
export const period = m => Math.sqrt(m / 100);
export const pos = (A, m, t) => -A * Math.cos(2 * Math.PI * t / period(m));
const num = (x, d = 1) => { let s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('-', '−'); if (s === '−' + (0).toFixed(d)) s = s.slice(1); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ m: 100, A: 2, t: 0, ghost: null, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout, btnGo;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 't', 1, () => update());
  let running = false;
  const full = () => st.t >= TMAX - 1e-6;
  function compute() {
    if (running && st.target == null && full()) { running = false; see('run'); see('m:' + st.m); see('A:' + st.A); }
  }
  const restart = () => { if (st.t > 0) st.ghost = { m: st.m, A: st.A, t: st.t }; st.t = 0; st.target = null; running = false; };
  function param(k, v) { if (locked(k) || st.target != null) { ctl[k].set(k === 'm' ? String(st.m) : st.A); return; } if (v === st[k]) return; restart(); st[k] = v; update(); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'spring-svg');
    stage.append(svg);
    ctl.m = Controls.segmented({ label: () => T(STR.m), value: String(st.m), options: [100, 200, 400].map(v => ({ value: String(v), label: () => v + ' g' })), onChange: v => param('m', +v) });
    ctl.A = Controls.slider({ label: () => T(STR.A), min: 1, max: 4, step: 1, value: st.A, format: v => v + ' cm', onChange: v => param('A', v) });
    btnGo = el('button', { type: 'button', class: 'btn btn-small', onclick: () => {
      if (locked('t') || st.target != null) return;
      if (st.t > 0) restart();
      running = true; anim(TMAX); update();
    } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(el('div', { class: 'lens-ctl' }, ctl.m.el, ctl.A.el), btnGo, readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 34, Y0 = 84, W = 292, Hh = 68, X = t => X0 + t / TMAX * W, Y = y => Y0 - y / YMAX * Hh;
    for (let y = -4; y <= 4; y += 2) { s.el('line', { x1: X0, y1: Y(y), x2: X0 + W, y2: Y(y), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(y) + 4, String(y), 10, 'end', 'var(--muted)', 500); }
    for (let t = 1; t < TMAX; t++) s.txt(X(t), Y(-YMAX) + 14, String(t), 10, 'middle', 'var(--muted)', 500);
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y(-YMAX), x2: X0, y2: Y(YMAX), style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(X0 + W, Y(-YMAX) + 14, T(STR.tAx), 10, 'end', 'var(--muted)', 600); s.txt(X0 + 4, 12, T(STR.yAx), 10, 'start', 'var(--muted)', 600);
    const curve = (p, tEnd) => { const P = [], n = Math.max(2, Math.ceil(tEnd * 40)); for (let i = 0; i <= n; i++) { const t = tEnd * i / n; P.push(X(t).toFixed(1) + ',' + Y(pos(p.A, p.m, t)).toFixed(1)); } return P.join(' '); };
    if (st.ghost) s.el('polyline', { points: curve(st.ghost, st.ghost.t), style: 'fill:none;stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 3' });
    if (st.t > 0) s.el('polyline', { points: curve(st, st.t), style: 'fill:none;stroke:#2f6fae;stroke-width:2.4;stroke-linejoin:round' });
    s.el('circle', { cx: X(st.t), cy: Y(pos(st.A, st.m, st.t)), r: 3.5, style: 'fill:#2f6fae' });
    if (full() && st.target == null) {
      // the period: from the lowest point at t = 0 to the next one
      const Tp = period(st.m), yb = Y(-st.A) + 9;
      s.el('line', { x1: X(0), y1: yb, x2: X(Tp), y2: yb, style: 'stroke:#c44832;stroke-width:1.4' });
      [0, Tp].forEach(t => s.el('line', { x1: X(t), y1: yb - 4, x2: X(t), y2: yb + 4, style: 'stroke:#c44832;stroke-width:1.4' }));
      s.txt(X(Tp) + 7, yb + 4, 'T', 11, 'start', '#c44832', 700);
    }
  }
  function update() {
    compute();
    const busy = st.target != null;
    ctl.m.set(String(st.m)); ctl.m.disable(locked('m') || busy);
    ctl.A.set(st.A); ctl.A.disable(locked('A') || busy);
    btnGo.textContent = T(STR.go); btnGo.disabled = locked('t') || busy;
    const Tt = full() && !busy ? num(period(st.m), 2) + ' s' : T(STR.open);
    readout.textContent = T(STR.info).replace('{y}', num(pos(st.A, st.m, st.t))).replace('{T}', Tt);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.ghost = null; }
      st.target = null; running = false;
      const changed = ['m', 'A'].some(k => k in cfg && cfg[k] !== st[k]);
      ['m', 'A'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('t' in cfg) st.t = cfg.t; else if (changed) st.t = 0;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const S = 0.03, VP = 0.15, TOP = 0.92, PZ = -0.07; // scene units per cm, paper speed per s, arm height, paper plane
const yEq = m => 0.44 - 0.05 * Math.log2(m / 100);
const massSize = m => Math.cbrt(m / 100);

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(-0.22, 0.62, 1.95), target: V3(-0.24, 0.5, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const steel = new THREE.MeshStandardMaterial({ color: 0x6c7f93, roughness: 0.4, metalness: 0.55 });
  // stand
  const foot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.16), new THREE.MeshStandardMaterial({ color: 0x2e3a42, roughness: 0.5 })); foot.position.set(0.2, 0.01, -0.02); foot.castShadow = true; scene.add(foot);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, TOP + 0.04, 12), steel); rod.position.set(0.2, (TOP + 0.04) / 2, -0.02); rod.castShadow = true; scene.add(rod);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.22, 12), steel); arm.rotation.z = Math.PI / 2; arm.position.set(0.09, TOP, -0.02); scene.add(arm);
  // spring: a helix of unit length (y from 0 to −1), stretched with scale.y
  const helix = []; const TURNS = 16, RS = 0.022;
  for (let i = 0; i <= TURNS * 24; i++) { const u = i / (TURNS * 24), a = u * TURNS * 2 * Math.PI; helix.push(V3(Math.cos(a) * RS, -u, Math.sin(a) * RS)); }
  const spring = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix), TURNS * 24, 0.0025, 6), steel);
  spring.position.set(0, TOP, -0.02); scene.add(spring);
  // weight with a hook and a pen pointing back to the paper
  const brass = new THREE.MeshStandardMaterial({ color: 0xb8862b, roughness: 0.35, metalness: 0.6 });
  const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 28), brass); weight.castShadow = true; scene.add(weight);
  const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.02, 8), steel); scene.add(hook);
  const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 10), new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.4 })); pen.rotation.x = Math.PI / 2; scene.add(pen);
  // paper strip with a grid; it runs to the left, so the ink trail moves with it
  const PW = 1.0, PH = 0.36, PX = -0.4;
  const gridTex = makeCanvasTexture(1000, 360, (g, w, h) => {
    g.fillStyle = '#fbf9f3'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d7dee6'; g.lineWidth = 2;
    for (let y = 0; y <= h; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    for (let x = 0; x <= w; x += 30) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.strokeStyle = '#9fb0c0'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
  });
  gridTex.wrapS = THREE.RepeatWrapping;
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: gridTex, roughness: 0.9, side: THREE.DoubleSide }));
  paper.position.set(PX, 0, PZ); scene.add(paper);
  const rollers = [PX - PW / 2, PX + PW / 2].map(x => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, PH + 0.04, 20), new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.6 })); r.position.set(x, 0, PZ - 0.014); r.castShadow = true; scene.add(r); return r; });
  const posts = [PX - PW / 2, PX + PW / 2].map(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1, 8), steel); p.position.set(x, 0, PZ - 0.014); scene.add(p); return p; });
  const ink = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x2f6fae })); scene.add(ink);
  const lab = bench.label(V3(), { offset: V3(0.1, 0, 0) });
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.m, st.A, st.t, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const ye = yEq(st.m), y = ye + pos(st.A, st.m, st.t) * S, k = massSize(st.m);
    const wh = 0.05 * k, wr = 0.032 * k;
    weight.scale.set(k, k, k); weight.position.set(0, y - wh / 2, -0.02);
    hook.position.set(0, y + 0.01, -0.02);
    spring.scale.y = TOP - (y + 0.02);
    const pl = -PZ - 0.02 - wr + 0.004; // from the back of the weight to the paper
    pen.scale.y = pl; pen.position.set(0, y - wh / 2, -0.02 - wr - pl / 2 + 0.002);
    paper.position.y = ye; rollers.forEach(r => { r.position.y = ye; }); posts.forEach(p => { p.scale.y = ye - PH / 2 - 0.02; p.position.y = (ye - PH / 2 - 0.02) / 2; });
    gridTex.offset.x = (st.t * VP / PW) % 1;
    const P = [], n = Math.max(2, Math.ceil(st.t * 40));
    for (let i = 0; i <= n; i++) { const ti = st.t * i / n, x = -(st.t - ti) * VP; if (x < PX - PW / 2) continue; P.push(V3(x, ye + pos(st.A, st.m, ti) * S, PZ + 0.002)); }
    ink.geometry.dispose(); ink.geometry = new THREE.BufferGeometry().setFromPoints(P.length > 1 ? P : [V3(0, y, PZ + 0.002), V3(0, y, PZ + 0.002)]);
    lab.retarget(V3(wr, y - wh / 2, -0.02)); lab.text = 'y = ' + num(pos(st.A, st.m, st.t)) + ' cm'; lab.show(true);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.spring3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
