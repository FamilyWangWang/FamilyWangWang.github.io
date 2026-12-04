/* Vektoren – Ein Lichtstrahl trifft eine Ebene / 光线射向平面 / a light ray hits a plane (ES module).
   The plane E: x₁ + x₂ + x₃ = 4 (normal vector n⃗ = (1 | 1 | 1)) and a laser at A(3 | 3 | 4) shining in the direction
   u⃗ = (u₁ | u₂ | u₃), each −3…3. The beam is the ray x⃗ = A + t·u⃗ with t ≥ 0. Inserting into the coordinate form gives
   n⃗·A + t·(n⃗·u⃗) = 4, i.e. 10 + t·(n⃗·u⃗) = 4.
   Cases: 'hit' (t > 0, the beam meets E in S), 'back' (t < 0: the line meets E behind the laser, the beam misses),
          'par' (n⃗·u⃗ = 0, A not on E: never), 'zero' (u⃗ = 0⃗).
   Same axes as sims/coords3d.js (x₁ towards the viewer, x₂ right, x₃ up).
   apply(cfg) keys: u [u1,u2,u3], Z (target point on E or null), reset (clears seen), locked (['u'])
   state.res: { kind, nu, t, S, onZ }; seen: 'hit', 'back', 'par', 'Z'
   Registers window.Sims.ray3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d } from '../../idee/sims/wrap3d.js';
import { setupSpace, arrow, W, sprite, rod, V3, U } from './coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
export const A = [3, 3, 4], N = [1, 1, 1], D = 4;
const STR = {
  u: ['u₁', 'u₂', 'u₃'],
  hit: { de: 't = {t} > 0: Der Strahl trifft die Ebene im Punkt S.', zh: 't = {t} > 0：光线射到平面上的点 S。', en: 't = {t} > 0: the beam hits the plane at the point S.' },
  onZ: { de: 'S liegt auf dem Ziel Z ✓', zh: 'S 正好是目标点 Z ✓', en: 'S lies on the target Z ✓' },
  back: { de: 't = {t} < 0: Die Gerade schneidet E hinter dem Laser – der Strahl selbst trifft die Ebene nicht.', zh: 't = {t} < 0：直线与 E 的交点在激光器的后面——光线本身射不到平面。', en: 't = {t} < 0: the line meets E behind the laser – the beam itself does not hit the plane.' },
  par: { de: 'n⃗ · u⃗ = 0: Die Gleichung hat keine Lösung. Der Strahl läuft parallel zur Ebene und trifft sie nie.', zh: 'n⃗ · u⃗ = 0：方程无解。光线与平面平行，永远射不到它。', en: 'n⃗ · u⃗ = 0: the equation has no solution. The beam runs parallel to the plane and never hits it.' },
  zero: { de: 'u⃗ = 0⃗ hat keine Richtung – der Laser leuchtet nirgendwohin.', zh: 'u⃗ = 0⃗ 没有方向——激光不知道往哪里射。', en: 'u⃗ = 0⃗ has no direction – the laser shines nowhere.' },
  none: { de: 'keine Lösung', zh: '无解', en: 'no solution' },
  schem: { de: 'Einsetzen in die Ebenengleichung', zh: '代入平面方程', en: 'Inserting into the plane equation' }
};
const fmt = v => { const r = Math.round(v * 100) / 100, d = Number.isInteger(r) ? 0 : Number.isInteger(Math.round(r * 1000) / 100) ? 1 : 2; return (r < 0 ? '−' : '') + I18N.num(Math.abs(r), d); };
const vf = v => `(${v.map(fmt).join(' | ')})`, vc = v => `(${v.map(fmt).join('|')})`;
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const at = (t, u) => A.map((x, i) => x + t * u[i]);

/** the ray/line A + t·u⃗ and the plane E */
export function meet(u) {
  const nu = dot(N, u), na = dot(N, A);
  if (u.every(x => x === 0)) return { kind: 'zero', nu };
  if (nu === 0) return { kind: 'par', nu };
  const t = (D - na) / nu;
  return { kind: t > 0 ? 'hit' : 'back', nu, t, S: at(t, u) };
}

function makeFlat(init) {
  const st = Object.assign({ u: [-1, -1, -1], Z: null, seen: [], locked: [], res: {} }, init);
  let api = null, ctl = {}, info, readout, row;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() {
    const r = meet(st.u);
    r.onZ = r.kind === 'hit' && !!st.Z && r.S.every((x, i) => Math.abs(x - st.Z[i]) < 1e-9);
    if (r.kind !== 'zero') see(r.kind);
    if (r.onZ) see('Z');
    st.res = r;
  }
  function build(stage, controls) {
    info = el('div', { class: 'coords-info space-info' });
    stage.append(info);
    ctl.u = [0, 1, 2].map(i => Controls.stepper({ label: () => STR.u[i], min: -3, max: 3, value: st.u[i], onChange: v => { if (locked('u')) return; st.u[i] = v; update(); } }));
    row = el('div', { class: 'lens-ctl' }, ...ctl.u.map(c => c.el));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(row, readout);
  }
  const line = (text, cls = '') => el('div', { class: cls, html: I18N.vec(text) });
  function update() {
    compute();
    const r = st.res;
    ctl.u.forEach((c, i) => { c.set(st.u[i]); c.disable(locked('u')); });
    info.innerHTML = '';
    info.append(line('E: x₁ + x₂ + x₃ = 4', 'space-eq'), line(`g: x⃗ = ${vc(A)} + t · ${vc(st.u)}`, 'space-eq h'));
    const na = dot(N, A), nu = r.nu, term = nu === 0 ? ' + 0 · t' : ` ${nu < 0 ? '−' : '+'} ${Math.abs(nu) === 1 ? '' : Math.abs(nu)}t`;
    if (r.kind !== 'zero') info.append(line(`${na}${term} = ${D}  →  ${r.kind === 'par' ? T(STR.none) : 't = ' + fmt(r.t)}`, 'space-eq'));
    if (r.S) info.append(line(`S${vf(r.S)}`, r.kind === 'hit' ? 'coords-p' : 'coords-p ray-behind'));
    if (st.Z) info.append(line(`Z${vf(st.Z)}`, 'coords-q'));
    let ro = r.kind === 'hit' ? T(STR.hit).replace('{t}', fmt(r.t)) + (r.onZ ? ' ' + T(STR.onZ) : '')
      : r.kind === 'back' ? T(STR.back).replace('{t}', fmt(r.t)) : r.kind === 'par' ? T(STR.par) : T(STR.zero);
    readout.innerHTML = I18N.vec(ro);
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if (cfg.u) st.u = cfg.u.slice();
      if ('Z' in cfg) st.Z = cfg.Z;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.u.forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const BOX = [[-4.5, 4.5], [-4.5, 4.5], [-1, 4.5]];
const inBox = p => p.every((x, i) => x >= BOX[i][0] - 1e-9 && x <= BOX[i][1] + 1e-9);
/** largest t ≥ 0 (direction sign) for which A + t·u⃗ stays inside the box */
function exitT(u, sign = 1) {
  let hi = 1e9;
  for (let i = 0; i < 3; i++) {
    const v = sign * u[i];
    if (Math.abs(v) < 1e-12) continue;
    hi = Math.min(hi, ((v > 0 ? BOX[i][1] : BOX[i][0]) - A[i]) / v);
  }
  return hi;
}
const LASER = 0xe0261b, VIOLET = 0x6b4fb3;

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(2.9, 2.1, 3.4), target: V3(0.15, 0.75, 0.2),
    fov: 34, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  setupSpace(scene);
  // the plane: a big quad in E, clipped to the box −1…5 in every coordinate (Sutherland–Hodgman)
  let poly = [[-20, -20, D + 40], [20, -20, D], [20, 20, D - 40], [-20, 20, D]];
  for (let i = 0; i < 3; i++) for (const [lim, sg] of [[-1, 1], [5, -1]]) {
    const inside = p => sg * (p[i] - lim) >= -1e-9, out = [];
    poly.forEach((p, k) => {
      const q = poly[(k + 1) % poly.length], ip = inside(p), iq = inside(q);
      if (ip) out.push(p);
      if (ip !== iq) { const f = (lim - p[i]) / (q[i] - p[i]); out.push(p.map((x, j) => x + f * (q[j] - x))); }
    });
    poly = out;
  }
  const pos = [];
  for (let k = 1; k < poly.length - 1; k++) [poly[0], poly[k], poly[k + 1]].forEach(p => { const w = W(...p); pos.push(w.x, w.y, w.z); });
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const plane = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ color: VIOLET, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
  scene.add(plane);
  const tri = [[4, 0, 0], [0, 4, 0], [0, 0, 4]];
  tri.forEach((p, i) => scene.add(rod(W(...p), W(...tri[(i + 1) % 3]), VIOLET, 0.008)));
  const eLab = sprite('E', '#6b4fb3', 0.2); eLab.position.copy(W(-1, 4.3, 0.7)); scene.add(eLab);
  const c0 = W(1, 3, 0), nW = W(1, 1, 1).sub(W(0, 0, 0)).normalize();
  scene.add(arrow(c0, c0.clone().addScaledVector(nW, 0.42), 0x3e7d3a, 0.01));
  const nLab = sprite('n⃗', '#3e7d3a', 0.15); nLab.position.copy(c0).addScaledVector(nW, 0.47).add(V3(0.05, 0.04, 0)); scene.add(nLab);
  // the laser: a small tube at A, turned along u⃗
  const laser = new THREE.Group(); laser.position.copy(W(...A)); scene.add(laser);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 20), new THREE.MeshStandardMaterial({ color: 0x3a3f44, roughness: 0.4, metalness: 0.3 }));
  body.position.y = -0.11; laser.add(body);
  const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.03, 0.03, 20), new THREE.MeshStandardMaterial({ color: LASER, emissive: 0x500000 }));
  tip.position.y = -0.008; laser.add(tip);
  const aLab = sprite('A', '#24302c', 0.13); aLab.position.copy(W(...A)).add(V3(0.13, 0.13, 0)); scene.add(aLab);
  const dyn = new THREE.Group(); scene.add(dyn);
  const beamM = new THREE.MeshBasicMaterial({ color: LASER });
  const beam = (p, q, r = 0.008) => { const m = rod(p, q, LASER, r); m.material = beamM; dyn.add(m); };

  let key = '';
  function sync() {
    const st = flat.state, r = st.res, k2 = [st.u.join(','), st.Z].join('|');
    if (k2 === key) return; key = k2;
    dyn.clear();
    const zero = r.kind === 'zero';
    const uw = zero ? V3(0, -1, 0) : W(...st.u).sub(W(0, 0, 0)).normalize();
    laser.quaternion.setFromUnitVectors(V3(0, 1, 0), uw);
    if (st.Z) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.04, 0.06, 28), new THREE.MeshBasicMaterial({ color: 0x2c63b8, side: THREE.DoubleSide }));
      ring.position.copy(W(...st.Z)).addScaledVector(nW, 0.004); ring.lookAt(ring.position.clone().add(nW)); dyn.add(ring);
      const zl = sprite('Z', '#2c63b8', 0.14); zl.position.copy(W(...st.Z)).add(V3(-0.1, 0.08, 0)); dyn.add(zl);
    }
    if (zero) return;
    if (r.kind === 'hit') {
      beam(W(...A), W(...r.S));
      const spot = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), new THREE.MeshBasicMaterial({ color: 0xff5a3c, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
      spot.position.copy(W(...r.S)).addScaledVector(nW, 0.006); spot.lookAt(spot.position.clone().add(nW)); dyn.add(spot);
      const sl = sprite('S', '#c44832', 0.14); sl.position.copy(W(...r.S)).add(V3(0.09, 0.07, 0)); dyn.add(sl);
    } else {
      beam(W(...A), W(...at(exitT(st.u), st.u)));
    }
    if (r.kind === 'back') { // the line behind the laser, dashed, up to S (or the box)
      const tb = Math.max(r.t, -exitT(st.u, -1)), P = W(...A), Q = W(...at(tb, st.u)), n = Math.max(4, Math.round(P.distanceTo(Q) / 0.07));
      for (let k = 0; k < n; k++) dyn.add(rod(P.clone().lerp(Q, k / n), P.clone().lerp(Q, (k + 0.5) / n), 0x8a9590, 0.005));
      if (inBox(r.S)) {
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), new THREE.MeshStandardMaterial({ color: 0x8a9590 })); d.position.copy(W(...r.S)); dyn.add(d);
        const sl = sprite('S', '#6d7873', 0.13); sl.position.copy(W(...r.S)).add(V3(0.09, 0.07, 0)); dyn.add(sl);
      }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ray3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, { de: 'Ziehen: Ansicht drehen · Scrollen: zoomen', zh: '拖动：旋转视角 · 滚轮：缩放', en: 'Drag: rotate the view · scroll: zoom' });
