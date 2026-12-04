/* Funktionen – Wasserstrahl und Parabel / 水柱与抛物线 / Water jet and parabola (ES module).
   A garden hose nozzle on the ground sprays water at the angle α with the speed v (no air resistance, g = 9.81 m/s²).
   The jet is the parabola y = tan α · x − g / (2 v² cos² α) · x². It lands at w = v² · sin 2α / g; its vertex S lies
   halfway, at x = w / 2, y = v² · sin² α / (2g). A tape on the ground measures the distance; "Merken" keeps a jet as a
   dashed curve for comparison (up to four).
   apply(cfg) keys: a (degrees, 15…75 in steps of 5), v (5…10 m/s), reset (clears seen and the kept jets), locked
   seen: 'a:<α>' and 'av:<α>:<v>' for every jet shown
   Registers window.Sims.jet3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  a: { de: 'Winkel α', zh: '角度 α', en: 'Angle α' },
  v: { de: 'Geschwindigkeit v in m/s', zh: '速度 v（m/s）', en: 'Speed v in m/s' },
  pin: { de: 'Strahl merken', zh: '记住这条水柱', en: 'Keep this jet' },
  clear: { de: 'Gemerkte löschen', zh: '清除记住的', en: 'Clear kept jets' },
  info: { de: 'Weite w = {w} m · Scheitel S({xs} | {ys}) · y = −{k} · (x − {xs})² + {ys}', zh: '射程 w = {w} m · 顶点 S({xs} | {ys}) · y = −{k} · (x − {xs})² + {ys}', en: 'Distance w = {w} m · vertex S({xs} | {ys}) · y = −{k} · (x − {xs})² + {ys}' },
  xAx: { de: 'x in m', zh: 'x / m', en: 'x in m' },
  yAx: { de: 'y in m', zh: 'y / m', en: 'y in m' },
  schem: { de: 'Der Strahl als Graph', zh: '水柱的图像', en: 'The jet as a graph' }
};
const G = 9.81, XMAX = 12, YMAX = 6;
const rad = a => a * Math.PI / 180;
export function jet(a, v) {
  const c = Math.cos(rad(a)), s = Math.sin(rad(a));
  const k = G / (2 * v * v * c * c), w = v * v * Math.sin(rad(2 * a)) / G;
  return { k, w, xs: w / 2, ys: v * v * s * s / (2 * G), y: x => Math.tan(rad(a)) * x - k * x * x };
}
const num = (x, d = 1) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ a: 30, v: 7, pins: [], seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, btnPin, btnClear;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() { see('a:' + st.a); see('av:' + st.a + ':' + st.v); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'jet-svg');
    stage.append(svg);
    ctl.a = Controls.slider({ label: () => T(STR.a), min: 15, max: 75, step: 5, value: st.a, format: v => v + '°', onChange: v => { if (locked('a')) { ctl.a.set(st.a); return; } st.a = v; update(); } });
    ctl.v = Controls.stepper({ label: () => T(STR.v), min: 5, max: 10, value: st.v, onChange: v => { if (locked('v')) { ctl.v.set(st.v); return; } st.v = v; update(); } });
    btnPin = el('button', { type: 'button', class: 'btn btn-small', onclick: () => {
      if (locked('pin') || st.pins.some(p => p.a === st.a && p.v === st.v)) return;
      st.pins.push({ a: st.a, v: st.v }); if (st.pins.length > 4) st.pins.shift(); update();
    } });
    btnClear = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('pin')) return; st.pins = []; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(el('div', { class: 'lens-ctl' }, ctl.a.el, ctl.v.el), el('div', { class: 'lens-ctl' }, btnPin, btnClear), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 30, Y0 = 156, W = 296, Hh = 140, X = x => X0 + x / XMAX * W, Y = y => Y0 - y / YMAX * Hh;
    for (let y = 0; y <= YMAX; y += 2) { s.el('line', { x1: X0, y1: Y(y), x2: X0 + W, y2: Y(y), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(y) + 4, String(y), 10, 'end', 'var(--muted)', 500); }
    for (let x = 0; x <= XMAX; x += 2) { s.el('line', { x1: X(x), y1: Y0, x2: X(x), y2: Y(YMAX), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X(x), Y0 + 14, String(x), 10, 'middle', 'var(--muted)', 500); }
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y(YMAX), style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(X0 + W, Y0 - 5, T(STR.xAx), 10, 'end', 'var(--muted)', 600); s.txt(X0 + 4, 12, T(STR.yAx), 10, 'start', 'var(--muted)', 600);
    const path = j => { const P = []; for (let i = 0; i <= 60; i++) { const x = j.w * i / 60; P.push(X(x).toFixed(1) + ',' + Y(Math.max(0, j.y(x))).toFixed(1)); } return P.join(' '); };
    st.pins.forEach(p => { if (p.a === st.a && p.v === st.v) return; s.el('polyline', { points: path(jet(p.a, p.v)), style: 'fill:none;stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 3' }); });
    const j = jet(st.a, st.v);
    s.el('line', { x1: X(j.xs), y1: Y0, x2: X(j.xs), y2: Y(j.ys) - 6, style: 'stroke:#2e8a6e;stroke-width:1.2;stroke-dasharray:4 3' });
    s.el('polyline', { points: path(j), style: 'fill:none;stroke:#2f6fae;stroke-width:2.6;stroke-linejoin:round' });
    s.el('circle', { cx: X(j.xs), cy: Y(j.ys), r: 3.5, style: 'fill:#c44832' });
    s.txt(X(j.xs), Y(j.ys) - 7, 'S', 11, 'middle', '#c44832', 700);
    s.el('circle', { cx: X(j.w), cy: Y0, r: 3.5, style: 'fill:#2f6fae' });
  }
  function update() {
    compute();
    ctl.a.set(st.a); ctl.a.disable(locked('a'));
    ctl.v.set(st.v); ctl.v.disable(locked('v'));
    btnPin.textContent = '📌 ' + T(STR.pin); btnClear.textContent = T(STR.clear);
    btnPin.disabled = locked('pin') || st.pins.some(p => p.a === st.a && p.v === st.v);
    btnClear.disabled = locked('pin') || !st.pins.length;
    const j = jet(st.a, st.v);
    readout.textContent = T(STR.info).replace('{w}', num(j.w)).replaceAll('{xs}', num(j.xs)).replaceAll('{ys}', num(j.ys)).replace('{k}', num(j.k, 2));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.pins = []; }
      if ('a' in cfg) st.a = cfg.a;
      if ('v' in cfg) st.v = cfg.v;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const K = 0.1, X0 = -0.6; // scene units per metre, nozzle position

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.02, 0.42, 1.45), target: V3(0.02, 0.21, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  // measuring tape along the ground, 0 … 12 m
  const tapeTex = makeCanvasTexture(1536, 96, (g, w, h) => {
    g.fillStyle = '#f4e6a6'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2e3a42'; g.font = '700 40px sans-serif'; g.textAlign = 'center';
    for (let m = 0; m <= 120; m++) { const x = 8 + m / 120 * (w - 16), big = m % 10 === 0; g.fillRect(x - 1, 0, big ? 4 : 2, big ? 34 : m % 5 ? 12 : 22); if (big) g.fillText(String(m / 10), Math.min(w - 24, Math.max(24, x)), 82); }
  });
  const tape = new THREE.Mesh(new THREE.PlaneGeometry(XMAX * K * 1536 / 1520, 0.075), new THREE.MeshStandardMaterial({ map: tapeTex, roughness: 0.8 }));
  tape.rotation.x = -Math.PI / 2; tape.position.set(X0 + XMAX * K / 2, 0.002, 0.075); tape.receiveShadow = true; scene.add(tape);
  // nozzle: a little stand with a brass tube that tilts with α
  const brass = new THREE.MeshStandardMaterial({ color: 0xb8862b, roughness: 0.35, metalness: 0.6 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.036, 0.016, 24), new THREE.MeshStandardMaterial({ color: 0x3d6b45, roughness: 0.6 }));
  base.position.set(X0, 0.008, 0); base.castShadow = true; scene.add(base);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.009, 0.06, 16), brass); nozzle.castShadow = true; scene.add(nozzle);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(X0, 0.01, 0), V3(X0 - 0.08, 0.008, -0.05), V3(X0 - 0.2, 0.008, -0.2), V3(X0 - 0.3, 0.008, -0.5)]), 24, 0.008, 8), new THREE.MeshStandardMaterial({ color: 0x3d8a4a, roughness: 0.5 }));
  scene.add(hose);
  const water = new THREE.MeshStandardMaterial({ color: 0x4aa3df, roughness: 0.15, transparent: true, opacity: 0.72 });
  let jetMesh = null;
  const splash = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.004, 8, 24), water); splash.rotation.x = Math.PI / 2; scene.add(splash);
  const vtx = new THREE.Mesh(new THREE.SphereGeometry(0.008, 14, 10), new THREE.MeshStandardMaterial({ color: 0xc44832 })); scene.add(vtx);
  const axis = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: 0x2e8a6e, dashSize: 0.015, gapSize: 0.01 })); scene.add(axis);
  const pins = new THREE.Group(); scene.add(pins);
  const labS = bench.label(V3(), { offset: V3(0, 0.05, 0) });
  const labW = bench.label(V3(), { offset: V3(0, -0.06, 0.08) });
  const pts = (j, n = 48) => { const P = []; for (let i = 0; i <= n; i++) { const x = j.w * i / n; P.push(V3(X0 + x * K, Math.max(0, j.y(x)) * K + 0.03 * (1 - i / n), 0)); } return P; };
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.a, st.v, st.pins.map(p => p.a + ':' + p.v).join(','), I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const j = jet(st.a, st.v), ar = rad(st.a);
    nozzle.position.set(X0 + Math.cos(ar) * 0.012, 0.016 + Math.sin(ar) * 0.012, 0); nozzle.rotation.set(0, 0, ar - Math.PI / 2);
    if (jetMesh) { jetMesh.geometry.dispose(); scene.remove(jetMesh); }
    jetMesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts(j)), 96, 0.0055, 8), water); jetMesh.castShadow = true; scene.add(jetMesh);
    splash.position.set(X0 + j.w * K, 0.004, 0);
    vtx.position.set(X0 + j.xs * K, j.ys * K + 0.015, 0);
    axis.geometry.setFromPoints([V3(X0 + j.xs * K, 0.003, 0), V3(X0 + j.xs * K, j.ys * K + 0.015, 0)]); axis.computeLineDistances();
    pins.children.forEach(c => c.geometry.dispose()); pins.clear();
    st.pins.forEach(p => { if (p.a === st.a && p.v === st.v) return; const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts(jet(p.a, p.v))), new THREE.LineDashedMaterial({ color: 0x7a8794, dashSize: 0.015, gapSize: 0.01 })); l.computeLineDistances(); pins.add(l); });
    labS.retarget(vtx.position.clone()); labS.text = 'S'; labS.show(true);
    labW.retarget(V3(X0 + j.w * K, 0, 0)); labW.text = 'w = ' + num(j.w) + ' m'; labW.show(true);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.jet3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
