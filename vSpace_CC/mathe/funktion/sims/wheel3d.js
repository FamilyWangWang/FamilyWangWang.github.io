/* Funktionen – Riesenrad und Sinus / 摩天轮与正弦 / Ferris wheel and sine (ES module).
   A Ferris wheel (radius R, hub height M, one turn in T seconds) turns anticlockwise. The red gondola starts at hub
   height on the right, so its height is h(t) = M + R · sin(360° · t / T). The graph is drawn while the wheel turns;
   after a change of R, M or T the clock starts again and the last full round stays as a dashed curve.
   apply(cfg) keys: R, M, T, t, hide (graph and numbers '?'), reset, locked
   seen: 'round' (a full turn), 'R:<R>', 'M:<M>', 'T:<T>' (the values of each full turn)
   Registers window.Sims.wheel3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  R: { de: 'Radius R', zh: '半径 R', en: 'Radius R' },
  M: { de: 'Höhe der Achse M', zh: '轴的高度 M', en: 'Height of the hub M' },
  T: { de: 'Dauer einer Runde T', zh: '转一圈的时间 T', en: 'Time for one turn T' },
  turn: { de: '▶ Eine Runde', zh: '▶ 转一圈', en: '▶ One turn' },
  zero: { de: 'Uhr auf 0', zh: '时间归零', en: 'Clock to 0' },
  info: { de: 'h(t) = {M} + {R} · sin(360° · t / {T}) · jetzt t = {t} s, h = {h} m', zh: 'h(t) = {M} + {R} · sin(360° · t / {T}) · 现在 t = {t} s，h = {h} m', en: 'h(t) = {M} + {R} · sin(360° · t / {T}) · now t = {t} s, h = {h} m' },
  tAx: { de: 't in s', zh: 't / s', en: 't in s' },
  hAx: { de: 'h in m', zh: 'h / m', en: 'h in m' },
  schem: { de: 'Höhe der roten Gondel über der Zeit', zh: '红色吊舱的高度随时间变化', en: 'Height of the red gondola over time' }
};
const TMAX = 120, HMAX = 16;
export const height = (R, M, T, t) => M + R * Math.sin(2 * Math.PI * t / T);
const num = (x, d = 1) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toString(); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ R: 5, M: 7, T: 40, t: 0, ghost: null, hide: false, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout, btnTurn, btnZero;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 't', () => 10, () => update()); // 10 model seconds per real second: a larger T turns more slowly
  let turnStart = null;
  function compute() {
    if (st.target == null && turnStart != null && st.t >= turnStart + st.T - 1e-6) {
      turnStart = null;
      if (!st.hide) { see('round'); see('R:' + st.R); see('M:' + st.M); see('T:' + st.T); }
    }
  }
  const restart = () => { if (st.t > 0) st.ghost = { R: st.R, M: st.M, T: st.T, t: st.t }; st.t = 0; st.target = null; turnStart = null; };
  function param(k, v) { if (locked(k) || st.target != null) { ctl[k].set(st[k]); return; } restart(); st[k] = v; if (st.M < st.R + 1) st.M = st.R + 1; update(); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'wheel-svg');
    stage.append(svg);
    ctl.R = Controls.slider({ label: () => T(STR.R), min: 2, max: 6, step: 1, value: st.R, format: v => v + ' m', onChange: v => param('R', v) });
    ctl.M = Controls.slider({ label: () => T(STR.M), min: 3, max: 9, step: 1, value: st.M, format: v => v + ' m', onChange: v => param('M', v) });
    ctl.T = Controls.segmented({ label: () => T(STR.T), value: String(st.T), options: [20, 30, 40, 60].map(v => ({ value: String(v), label: () => v + ' s' })), onChange: v => param('T', +v) });
    btnTurn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => {
      if (locked('t') || st.target != null) return;
      if (st.t + st.T > TMAX + 1e-6) restart();
      turnStart = st.t; anim(st.t + st.T); update();
    } });
    btnZero = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('t') || st.target != null) return; restart(); update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(el('div', { class: 'lens-ctl' }, ctl.R.el, ctl.M.el), ctl.T.el, el('div', { class: 'lens-ctl' }, btnTurn, btnZero), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 36, Y0 = 156, W = 290, Hh = 140, X = t => X0 + t / TMAX * W, Y = h => Y0 - h / HMAX * Hh;
    for (let h = 0; h <= HMAX; h += 4) { s.el('line', { x1: X0, y1: Y(h), x2: X0 + W, y2: Y(h), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(h) + 4, String(h), 10, 'end', 'var(--muted)', 500); }
    for (let t = 0; t <= TMAX; t += 20) s.txt(X(t), Y0 + 14, String(t), 10, 'middle', 'var(--muted)', 500);
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y(HMAX), style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(X0 + W, Y0 - 5, T(STR.tAx), 10, 'end', 'var(--muted)', 600); s.txt(X0 + 4, 10, T(STR.hAx), 10, 'start', 'var(--muted)', 600);
    if (st.hide) { s.txt(X0 + W / 2, Y0 - Hh / 2, '?', 28, 'middle', 'var(--muted)', 700); return; }
    const curve = (p, tEnd) => { const P = [], n = Math.max(2, Math.ceil(tEnd * 3)); for (let i = 0; i <= n; i++) { const t = tEnd * i / n; P.push(X(t).toFixed(1) + ',' + Y(height(p.R, p.M, p.T, t)).toFixed(1)); } return P.join(' '); };
    if (st.ghost) s.el('polyline', { points: curve(st.ghost, st.ghost.t), style: 'fill:none;stroke:var(--muted);stroke-width:1.3;stroke-dasharray:4 3' });
    s.el('line', { x1: X0, y1: Y(st.M), x2: X0 + W, y2: Y(st.M), style: 'stroke:#2e8a6e;stroke-width:1.6;stroke-dasharray:6 4' });
    s.txt(X0 + W + 3, Y(st.M) + 4, 'M', 10, 'start', '#2e8a6e', 700);
    if (st.t > 0) s.el('polyline', { points: curve(st, st.t), style: 'fill:none;stroke:#c44832;stroke-width:2.6;stroke-linejoin:round' });
    s.el('circle', { cx: X(st.t), cy: Y(height(st.R, st.M, st.T, st.t)), r: 3.5, style: 'fill:#c44832' });
  }
  function update() {
    compute();
    const busy = st.target != null;
    ['R', 'M'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || busy); });
    ctl.T.set(String(st.T)); ctl.T.disable(locked('T') || busy);
    btnTurn.textContent = T(STR.turn); btnZero.textContent = T(STR.zero);
    btnTurn.disabled = locked('t') || busy; btnZero.disabled = locked('t') || busy || st.t === 0;
    const q = v => st.hide ? '?' : v;
    readout.textContent = T(STR.info).replace('{M}', q(st.M)).replace('{R}', q(st.R)).replace('{T}', q(st.T)).replace('{t}', num(st.t)).replace('{h}', q(num(height(st.R, st.M, st.T, st.t)))) ;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.ghost = null; }
      st.target = null; turnStart = null;
      const changed = ['R', 'M', 'T'].some(k => k in cfg && cfg[k] !== st[k]);
      ['R', 'M', 'T'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if (st.M < st.R + 1) st.M = st.R + 1;
      if ('t' in cfg) st.t = cfg.t; else if (changed) st.t = 0;
      st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const K = 0.05, NG = 8; // scene units per metre, gondolas

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.25, 0.55, 1.75), target: V3(0.05, 0.4, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const steel = new THREE.MeshStandardMaterial({ color: 0x6c7f93, roughness: 0.45, metalness: 0.5 });
  const wheel = new THREE.Group(); scene.add(wheel);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 96), steel); wheel.add(rim);
  const spokes = []; for (let i = 0; i < NG; i++) { const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 6), steel); wheel.add(sp); spokes.push(sp); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 20), steel); hub.rotation.x = Math.PI / 2; scene.add(hub);
  const legs = [-1, 1].flatMap(sz => [-1, 1].map(sx => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 1, 8), steel); l.userData = { sx, sz }; scene.add(l); return l; }));
  const gondMat = new THREE.MeshStandardMaterial({ color: 0xe0e6ea, roughness: 0.5 }), redMat = new THREE.MeshStandardMaterial({ color: 0xc44832, roughness: 0.45 });
  const gond = []; for (let i = 0; i < NG; i++) { const g = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, 0.03), i === 0 ? redMat : gondMat); g.castShadow = true; scene.add(g); gond.push(g); }
  // height pole on the right with a mark, and a dashed line from the red gondola
  const pole = new THREE.Mesh(new THREE.BoxGeometry(0.008, 1, 0.008), new THREE.MeshStandardMaterial({ color: 0x2e3a42 })); scene.add(pole);
  const ticks = new THREE.Group(); scene.add(ticks);
  for (let m = 0; m <= 16; m += 2) { const tk = new THREE.Mesh(new THREE.BoxGeometry(m % 4 ? 0.012 : 0.022, 0.0025, 0.004), new THREE.MeshStandardMaterial({ color: 0x2e3a42 })); tk.position.y = m * K; ticks.add(tk); }
  const mark = new THREE.Mesh(new THREE.SphereGeometry(0.009, 14, 10), redMat); scene.add(mark);
  const dash = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(0, 0, 0), V3(1, 0, 0)]), new THREE.LineDashedMaterial({ color: 0xc44832, dashSize: 0.012, gapSize: 0.008 })); scene.add(dash);
  const lab = bench.label(V3(), { offset: V3(0.06, 0, 0) });
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.R, st.M, st.T, st.t, st.hide, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const r = st.R * K, cy = st.M * K, ang = 2 * Math.PI * st.t / st.T;
    wheel.position.set(0, cy, 0); rim.scale.set(r, r, 1);
    spokes.forEach((sp, i) => { const a = ang + 2 * Math.PI * i / NG; sp.scale.y = r; sp.position.set(Math.cos(a) * r / 2, Math.sin(a) * r / 2, 0); sp.rotation.z = a - Math.PI / 2; });
    hub.position.set(0, cy, 0);
    legs.forEach(l => { const { sx, sz } = l.userData, foot = V3(sx * (r * 0.75 + 0.03), 0, sz * 0.05), top = V3(0, cy, sz * 0.03), d = top.clone().sub(foot); l.scale.y = d.length(); l.position.copy(foot).addScaledVector(d, 0.5); l.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); });
    gond.forEach((g, i) => { const a = ang + 2 * Math.PI * i / NG; g.position.set(Math.cos(a) * r, cy + Math.sin(a) * r - 0.02, 0.02); });
    const px = r + 0.12, h = height(st.R, st.M, st.T, st.t) * K;
    pole.scale.y = 16 * K; pole.position.set(px, 8 * K, 0); ticks.position.set(px, 0, 0);
    mark.position.set(px, h, 0);
    const gx = Math.cos(ang) * r;
    dash.geometry.setFromPoints([V3(gx, h, 0.02), V3(px, h, 0)]); dash.computeLineDistances();
    lab.retarget(V3(px, h, 0)); lab.text = st.hide ? 'h = ?' : 'h = ' + num(height(st.R, st.M, st.T, st.t)) + ' m'; lab.show(true);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.wheel3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
