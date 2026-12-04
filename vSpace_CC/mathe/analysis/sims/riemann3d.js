/* Analysis – Ober- und Untersumme / 上和与下和 / Upper and lower sums (ES module).
   The area under f(x) = x² between 0 and 3 is filled with n wooden blocks of width 3/n standing on the x-axis.
   Lower sum: each block as high as f at its left end (all blocks lie under the curve). Upper sum: red caps are added
   up to f at the right end (the blocks reach over the curve). "Stapeln" slides all red caps into one column beside the area:
   they fill exactly one strip of height f(3) − f(0) = 9, so O − U = 3/n · 9 = 27/n. Both sums close in on 9.
   apply(cfg) keys: n (2, 4, 8, 16, 32, 64), mode ('lo' / 'up'), stack (bool, animated), reset (clears seen), locked
   ('n', 'mode', 'stack')
   seen: 'lo:<n>', 'up:<n>', 'stack:<n>' (caps fully stacked)
   Registers window.Sims.riemann3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  n: { de: 'Anzahl der Streifen n', zh: '长条数 n', en: 'Number of strips n' },
  mode: { de: 'Summe', zh: '求和方式', en: 'Sum' },
  lo: { de: 'Untersumme U', zh: '下和 U', en: 'Lower sum L' },
  up: { de: 'Obersumme O', zh: '上和 O', en: 'Upper sum U' },
  stack: { de: '▶ Rote Kappen stapeln', zh: '▶ 把红色小块叠起来', en: '▶ Stack the red caps' },
  unstack: { de: 'Zurücklegen', zh: '放回去', en: 'Put back' },
  info: { de: 'n = {n} · Streifenbreite {w} · U = {lo} · O = {up} · O − U = {d}', zh: 'n = {n} · 长条宽 {w} · U = {lo} · O = {up} · O − U = {d}', en: 'n = {n} · strip width {w} · L = {lo} · U = {up} · U − L = {d}' },
  xAx: { de: 'x', zh: 'x', en: 'x' },
  schem: { de: 'Fläche unter der Parabel von 0 bis 3', zh: '抛物线下方从 0 到 3 的面积', en: 'Area under the parabola from 0 to 3' }
};
export const NS = [2, 4, 8, 16, 32, 64];
export const f = x => x * x;
const B = 3, GAP = 0.15; // the stacked caps stand GAP right of x = 3
export const lower = n => { let s = 0; for (let i = 0; i < n; i++) s += f(i * B / n); return s * B / n; };
export const upper = n => { let s = 0; for (let i = 1; i <= n; i++) s += f(i * B / n); return s * B / n; };
const fmt = (x, d = 3) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const short = x => fmt(x, Number.isInteger(x * 1000) ? (Number.isInteger(x) ? 0 : Number.isInteger(x * 10) ? 1 : Number.isInteger(x * 100) ? 2 : 3) : 3);

function makeFlat(init) {
  const st = Object.assign({ n: 4, mode: 'lo', stack: false, p: 0, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout, btnStack;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 'p', 0.7, () => update());
  function compute() {
    see(st.mode + ':' + st.n);
    if (st.mode === 'up' && st.stack && st.p >= 1) see('stack:' + st.n);
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'riemann-svg');
    stage.append(svg);
    ctl.n = Controls.segmented({ label: () => T(STR.n), value: String(st.n), options: NS.map(v => ({ value: String(v), label: () => String(v) })), onChange: v => { if (locked('n')) { ctl.n.set(String(st.n)); return; } st.n = +v; st.stack = false; st.p = 0; st.target = null; update(); } });
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: [{ value: 'lo', label: () => T(STR.lo) }, { value: 'up', label: () => T(STR.up) }], onChange: v => { if (locked('mode')) { ctl.mode.set(st.mode); return; } st.mode = v; if (v === 'lo') { st.stack = false; st.p = 0; st.target = null; } update(); } });
    btnStack = el('button', { type: 'button', class: 'btn btn-small', onclick: () => {
      if (locked('stack') || st.mode !== 'up') return;
      st.stack = !st.stack; anim(st.stack ? 1 : 0); update();
    } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.n.el, el('div', { class: 'lens-ctl' }, ctl.mode.el, btnStack), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 30, Y0 = 160, W = 296, Hh = 148, XD = 4.6, X = x => X0 + x / XD * W, Y = y => Y0 - y / 9.5 * Hh;
    for (let y = 0; y <= 9; y += 3) { s.el('line', { x1: X0, y1: Y(y), x2: X(B), y2: Y(y), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(y) + 4, String(y), 10, 'end', 'var(--muted)', 500); }
    for (let x = 1; x <= B; x++) s.txt(X(x), Y0 + 13, String(x), 10, 'middle', 'var(--muted)', 500);
    const n = st.n, w = B / n, p = st.mode === 'up' ? st.p : 0;
    for (let i = 0; i < n; i++) {
      const a = i * w, lo = f(a), hi = f(a + w);
      s.el('rect', { x: X(a), y: Y(lo), width: X(w) - X0, height: Y0 - Y(lo), style: 'fill:#d9b98a;stroke:#8a5a33;stroke-width:' + (n > 16 ? 0.3 : 0.8) });
      if (st.mode === 'up') { const cx = a + (B + GAP - a) * p; s.el('rect', { x: X(cx), y: Y(hi), width: X(w) - X0, height: Y(lo) - Y(hi), style: 'fill:#e0796a;fill-opacity:.8;stroke:#c44832;stroke-width:' + (n > 16 ? 0.3 : 0.8) }); }
    }
    const P = []; for (let i = 0; i <= 80; i++) { const x = B * i / 80; P.push(X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1)); }
    s.el('polyline', { points: P.join(' '), style: 'fill:none;stroke:#2e8a6e;stroke-width:2.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X(B), y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y(9.5), style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(X(1.9), Y(f(1.9)) - 8, 'f', 12, 'end', '#2e8a6e', 700);
  }
  function update() {
    compute();
    ctl.n.set(String(st.n)); ctl.n.disable(locked('n'));
    ctl.mode.set(st.mode); ctl.mode.disable(locked('mode'));
    btnStack.textContent = st.stack ? T(STR.unstack) : T(STR.stack);
    btnStack.disabled = locked('stack') || st.mode !== 'up' || st.target != null;
    readout.textContent = T(STR.info).replace('{n}', st.n).replace('{w}', short(B / st.n)).replace('{lo}', fmt(lower(st.n))).replace('{up}', fmt(upper(st.n))).replace('{d}', short(27 / st.n));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('n' in cfg) st.n = cfg.n;
      if ('mode' in cfg) st.mode = cfg.mode;
      st.stack = !!cfg.stack && st.mode === 'up'; st.p = st.stack ? 1 : 0; st.target = null;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.p = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const KX = 0.3, KY = 0.06, BX = -0.55, D = 0.09, NMAX = 64; // x and y scale, left end, block depth

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.1, 0.55, 1.55), target: V3(0.02, 0.26, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  // back panel with a grid 0…3 × 0…9, drawn so that its lines meet the blocks (canvas aspect = panel aspect)
  const SX0 = -0.4, SX1 = 3.25, SY1 = 9.8, PW = (SX1 - SX0) * KX, PH = SY1 * KY, CW = 1024, CH = Math.round(CW * PH / PW);
  const panelTex = makeCanvasTexture(CW, CH, (g, w, h) => {
    const X = x => (x - SX0) / (SX1 - SX0) * w, Y = y => h - y / SY1 * h;
    g.fillStyle = '#f6f1e4'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(60,80,90,.28)'; g.lineWidth = 2;
    for (let x = 0; x <= 3; x += 0.5) { g.beginPath(); g.moveTo(X(x), Y(0)); g.lineTo(X(x), Y(9.5)); g.stroke(); }
    for (let y = 1; y <= 9; y++) { g.beginPath(); g.moveTo(X(0), Y(y)); g.lineTo(X(3), Y(y)); g.stroke(); }
    g.fillStyle = '#4a5860'; g.font = '600 34px sans-serif'; g.textAlign = 'right';
    for (let y = 3; y <= 9; y += 3) g.fillText(String(y), X(0) - 12, Y(y) + 12);
  });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.9 }));
  panel.position.set(BX + (SX0 + SX1) / 2 * KX, PH / 2, -D / 2 - 0.01); panel.receiveShadow = true; scene.add(panel);
  const foot = new THREE.Mesh(new RoundedBoxGeometry(PW + 0.04, 0.012, 0.03, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.6 }));
  foot.position.set(panel.position.x, 0.006, -D / 2 - 0.025); scene.add(foot);
  // the curve as a green bent wire in front of the blocks
  const cpts = []; for (let i = 0; i <= 90; i++) { const x = B * i / 90; cpts.push(V3(BX + x * KX, f(x) * KY, D / 2 + 0.008)); }
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cpts), 180, 0.004, 8), new THREE.MeshStandardMaterial({ color: 0x2e8a6e, roughness: 0.4 })));
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const blocks = new THREE.InstancedMesh(unit, new THREE.MeshStandardMaterial({ color: 0xd9b98a, roughness: 0.6 }), NMAX);
  const caps = new THREE.InstancedMesh(unit, new THREE.MeshStandardMaterial({ color: 0xe0796a, roughness: 0.5 }), NMAX);
  blocks.castShadow = caps.castShadow = true; blocks.receiveShadow = true; blocks.frustumCulled = caps.frustumCulled = false;
  scene.add(blocks, caps);
  const mark = new THREE.Object3D(); mark.position.set(BX + 0.3 * KX, 9.2 * KY, 0); scene.add(mark);
  const lab = bench.label(mark, { offset: V3(0, 0, 0), className: 'is-big' });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = V3(0, 0, 0), sc = V3(1, 1, 1);
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.n, st.mode, st.p, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const n = st.n, w = B / n, gap = n > 16 ? 0 : 0.0015, p = st.mode === 'up' ? st.p : 0;
    for (let i = 0; i < NMAX; i++) {
      if (i >= n) { m4.makeScale(0, 0, 0); blocks.setMatrixAt(i, m4); caps.setMatrixAt(i, m4); continue; }
      const a = i * w, lo = f(a), hi = f(a + w), cx = BX + (a + w / 2) * KX;
      if (lo > 0) { pos.set(cx, lo * KY / 2, 0); sc.set(w * KX - gap, lo * KY, D); m4.compose(pos, q, sc); } else m4.makeScale(0, 0, 0);
      blocks.setMatrixAt(i, m4);
      if (st.mode === 'up') {
        // the cap slides right into one column beside the area; it already sits at the right height
        const tx = BX + (B + GAP + w / 2) * KX, x = cx + (tx - cx) * Math.min(1, p * 1.0);
        pos.set(x, (lo + hi) / 2 * KY, 0.004 * (i % 2)); sc.set(w * KX - gap, (hi - lo) * KY, D * 0.98); m4.compose(pos, q, sc);
      } else m4.makeScale(0, 0, 0);
      caps.setMatrixAt(i, m4);
    }
    blocks.instanceMatrix.needsUpdate = caps.instanceMatrix.needsUpdate = true;
    const v = st.mode === 'up' ? upper(n) : lower(n);
    lab.text = (st.mode === 'up' ? T(STR.up) : T(STR.lo)) + ' = ' + fmt(v); lab.show(true);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.riemann3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
