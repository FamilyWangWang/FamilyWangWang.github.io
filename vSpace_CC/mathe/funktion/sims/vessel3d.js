/* Funktionen – Füllgraphen / 注水图像 / filling graphs (ES module).
   Water runs at a constant rate into a vessel (height H = 20 cm). The water level h is a function of the time t:
   where the vessel is wide the level rises slowly, where it is narrow it rises fast.
   Vessels (radius profile r(h), h and r in units of H): 'cyl' cylinder, 'glass' cone glass (narrow at the bottom),
   'erl' Erlenmeyer flask (wide at the bottom, neck), 'bulb' round flask with neck, 'step' wide then narrow cylinder.
   V(h) = ∫ π r² dh (table), t(h) = V(h) / q, the same q for every vessel; h(t) by inverting the table.
   apply(cfg) keys: vessel, t (seconds), hide (graph and readout '?'), reset, locked
   seen: '<vessel>' once it has been filled to the top
   Registers window.Sims.vessel3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  vessel: { de: 'Gefäß', zh: '容器', en: 'Vessel' },
  cyl: { de: 'Zylinder', zh: '圆柱', en: 'cylinder' },
  glass: { de: 'Spitzglas', zh: '尖底杯', en: 'cone glass' },
  erl: { de: 'Erlenmeyerkolben', zh: '锥形瓶', en: 'Erlenmeyer flask' },
  bulb: { de: 'Rundkolben', zh: '圆底烧瓶', en: 'round flask' },
  step: { de: 'Stufe', zh: '阶梯', en: 'step' },
  fill: { de: '▶ Füllen', zh: '▶ 注水', en: '▶ Fill' },
  empty: { de: 'Ausleeren', zh: '倒空', en: 'Empty' },
  info: { de: 't = {t} s · Füllhöhe h = {h} cm', zh: 't = {t} s · 水位 h = {h} cm', en: 't = {t} s · water level h = {h} cm' },
  full: { de: ' · voll nach {T} s', zh: ' · {T} s 后装满', en: ' · full after {T} s' },
  tAx: { de: 't in s', zh: 't / s', en: 't in s' },
  hAx: { de: 'h in cm', zh: 'h / cm', en: 'h in cm' },
  schem: { de: 'Füllgraph: Höhe h in Abhängigkeit von der Zeit t', zh: '注水图像：水位 h 随时间 t 的变化', en: 'Filling graph: level h as a function of time t' }
};
const HCM = 20, NT = 400;
export const PROFILES = {
  cyl: h => 0.32,
  glass: h => 0.04 + 0.38 * h,
  erl: h => h < 0.6 ? 0.42 - 0.55 * h : 0.09,
  bulb: h => h < 0.7086 ? Math.max(0.06, Math.sqrt(Math.max(0, 0.36 * 0.36 - (h - 0.36) ** 2))) : 0.09,
  step: h => h < 0.5 ? 0.4 : 0.18
};
export const NAMES = Object.keys(PROFILES);
/** cumulative volume table V[i] = V(i / NT) */
const VT = {};
NAMES.forEach(k => { const r = PROFILES[k], V = [0]; for (let i = 1; i <= NT; i++) { const a = (i - 1) / NT, b = i / NT, m = (a + b) / 2; V.push(V[i - 1] + Math.PI * r(m) ** 2 / NT); } VT[k] = V; });
const Q = VT.cyl[NT] / 20; // the cylinder is full after 20 s
export const total = k => VT[k][NT] / Q;
/** level (0…1) after t seconds */
export function level(k, t) {
  const V = VT[k], v = Math.min(V[NT], Math.max(0, t * Q));
  let lo = 0, hi = NT; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (V[m] < v) lo = m; else hi = m; }
  const f = V[hi] > V[lo] ? (v - V[lo]) / (V[hi] - V[lo]) : 0;
  return (lo + f) / NT;
}
export const TMAX = Math.max(...NAMES.map(total));
const num = (x, d = 1) => { const s = x.toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ vessel: 'cyl', t: 0, hide: false, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout, btnFill, btnEmpty;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 't', 6, () => update());
  function compute() { if (!st.hide && st.target == null && st.t >= total(st.vessel) - 1e-6) see(st.vessel); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'vessel-svg');
    stage.append(svg);
    ctl.vessel = Controls.segmented({ label: () => T(STR.vessel), value: st.vessel, options: NAMES.map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('vessel') || st.target != null) { ctl.vessel.set(st.vessel); return; } st.vessel = v; st.t = 0; update(); } });
    ctl.vessel.el.classList.add('ctl-wrap');
    btnFill = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('t') || st.target != null) return; if (st.t >= total(st.vessel) - 1e-6) st.t = 0; anim(total(st.vessel)); update(); } });
    btnEmpty = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('t')) return; st.target = null; st.t = 0; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.vessel.el, el('div', { class: 'lens-ctl' }, btnFill, btnEmpty), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 44, Y0 = 150, W = 280, Hh = 128, X = t => X0 + t / TMAX * W, Y = h => Y0 - h * Hh;
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W + 6, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - Hh - 8, style: 'stroke:var(--text);stroke-width:1.2' });
    for (let t = 0; t <= TMAX; t += 5) { s.el('line', { x1: X(t), y1: Y0, x2: X(t), y2: Y0 + 4, style: 'stroke:var(--text)' }); s.txt(X(t), Y0 + 15, String(t), 10, 'middle', 'var(--muted)', 500); }
    for (let c = 0; c <= HCM; c += 5) { s.el('line', { x1: X0 - 4, y1: Y(c / HCM), x2: X0, y2: Y(c / HCM), style: 'stroke:var(--text)' }); s.txt(X0 - 7, Y(c / HCM) + 4, String(c), 10, 'end', 'var(--muted)', 500); }
    s.txt(X0 + W, Y0 - 6, T(STR.tAx), 10, 'end', 'var(--muted)', 600);
    s.txt(X0 + 4, 14, T(STR.hAx), 10, 'start', 'var(--muted)', 600);
    const path = (k, tEnd) => { const P = []; for (let i = 0; i <= 160; i++) { const t = tEnd * i / 160; P.push(X(t).toFixed(1) + ',' + Y(level(k, t)).toFixed(1)); } return P.join(' '); };
    // earlier vessels (filled before) faintly, with their name
    NAMES.forEach(k => {
      if (k === st.vessel || !st.seen.includes(k) || st.hide) return;
      s.el('polyline', { points: path(k, total(k)), style: 'fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 3' });
    });
    if (!st.hide && st.t > 0) s.el('polyline', { points: path(st.vessel, st.t), style: 'fill:none;stroke:#2f6fae;stroke-width:2.8;stroke-linejoin:round' });
    if (!st.hide && st.t > 0) s.el('circle', { cx: X(st.t), cy: Y(level(st.vessel, st.t)), r: 3.5, style: 'fill:#2f6fae' });
    if (st.hide) s.txt(X0 + W / 2, Y0 - Hh / 2, '?', 28, 'middle', 'var(--muted)', 700);
  }
  function update() {
    compute();
    const busy = st.target != null, Tt = total(st.vessel);
    ctl.vessel.set(st.vessel); ctl.vessel.disable(locked('vessel') || busy);
    btnFill.textContent = T(STR.fill); btnEmpty.textContent = T(STR.empty);
    btnFill.disabled = locked('t') || busy; btnEmpty.disabled = locked('t') || st.t === 0;
    readout.textContent = st.hide ? T(STR.info).replace('{t}', num(st.t)).replace('{h}', '?')
      : T(STR.info).replace('{t}', num(st.t)).replace('{h}', num(level(st.vessel, st.t) * HCM)) + (st.t >= Tt - 1e-6 ? T(STR.full).replace('{T}', num(Tt)) : '');
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      st.target = null;
      if ('vessel' in cfg) st.vessel = cfg.vessel;
      st.t = 't' in cfg ? Math.min(cfg.t, total(st.vessel)) : Math.min(st.t, total(st.vessel));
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
const SC = 0.42, BASE = 0.02; // scene height of the vessel, bottom

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.2, 0.75, 1.25), target: V3(0, 0.24, 0), fov: 34, minDistance: 0.5, maxDistance: 4, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xe8f1f6, roughness: 0.08, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x3f86c8, roughness: 0.25, transparent: true, opacity: 0.78 });
  const lathe = (k, hTop, inset) => { const r = PROFILES[k], P = [V3(0.0001, 0, 0)]; const n = 80; for (let i = 0; i <= n; i++) { const h = hTop * i / n; P.push(V3(Math.max(0.0001, (r(Math.min(h, 0.9999)) - inset) * SC), h * SC, 0)); } P.push(V3(0.0001, hTop * SC, 0)); return new THREE.LatheGeometry(P, 64); };
  const glass = new THREE.Mesh(new THREE.BufferGeometry(), glassMat); glass.position.y = BASE; scene.add(glass);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 64), new THREE.MeshStandardMaterial({ color: 0xd7e2ea, roughness: 0.2 })); rim.rotation.x = Math.PI / 2; scene.add(rim);
  const water = new THREE.Mesh(new THREE.BufferGeometry(), waterMat); water.position.y = BASE; scene.add(water);
  const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 20), new THREE.MeshStandardMaterial({ color: 0x8a949e, metalness: 0.6, roughness: 0.3 }));
  tap.rotation.z = Math.PI / 2; tap.position.set(-0.05, BASE + SC + 0.1, 0); scene.add(tap);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1, 12), waterMat); scene.add(stream);
  const lab = bench.label(V3(0, 0, 0), { offset: V3(0, 0, 0) });
  let key = '', vKey = '';
  function sync() {
    const st = flat.state, h = level(st.vessel, st.t), k2 = [st.vessel, st.t, st.target != null, st.hide, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    if (vKey !== st.vessel) {
      vKey = st.vessel; glass.geometry.dispose(); glass.geometry = lathe(st.vessel, 1, 0);
      const rt = PROFILES[st.vessel](0.9999) * SC; rim.scale.set(rt, rt, rt); rim.position.y = BASE + SC;
      tap.position.x = -0.05;
    }
    water.geometry.dispose(); water.visible = h > 0.002;
    if (water.visible) water.geometry = lathe(st.vessel, h, 0.004 / SC);
    const filling = st.target != null, top = BASE + SC + 0.1, bot = BASE + h * SC;
    stream.visible = filling; stream.scale.y = top - bot; stream.position.set(0.012, (top + bot) / 2, 0);
    tap.position.set(-0.04, top, 0);
    lab.retarget(V3(PROFILES[st.vessel](Math.min(h, 0.9999)) * SC + 0.04, bot, 0)); lab.text = st.hide ? 'h = ?' : 'h = ' + num(h * HCM) + ' cm'; lab.show(h > 0.002);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.vessel3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
