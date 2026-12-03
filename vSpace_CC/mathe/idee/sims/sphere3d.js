/* Mathematische Intuition – Geometrie auf der Kugel / 球面上的几何 / geometry on the sphere (ES module).
   'triangle': an equilateral spherical triangle with one corner at the north pole. Side a (as an angle at the centre,
               5°…100°); the other corners lie at colatitude a, their longitudes A apart, where the angle A follows from the
               spherical law of cosines: cos A = cos a / (1 + cos a). a = 90°: the octant, A = 90°, angle sum 270°.
               Angle sum − 180° (the excess) = area / R² (Girard); share of the sphere = excess / 720°.
   'route'   : two places on the same latitude φ, Δλ apart. Along the parallel: R·cos φ·Δλ; along the great circle:
               R·arccos(sin²φ + cos²φ·cos Δλ), R = 6371 km.
   apply(cfg) keys: mode, a (deg), phi (deg), dl (deg), gc (show the great circle), hide (angles shown as '?'), reset, locked
   seen: 'octant' (a = 90°, angles shown), 'small' (a ≤ 10°, angles shown), 'gc' (great circle shown), 'pole' (gc, Δλ = 180°)
   Registers window.Sims.sphere3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from './wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  mode: { de: 'Ansicht', zh: '视图', en: 'View' },
  triangle: { de: 'Dreieck', zh: '三角形', en: 'Triangle' },
  route: { de: 'Flugroute', zh: '航线', en: 'Flight route' },
  a: { de: 'Seitenlänge a (Winkel am Kugelmittelpunkt)', zh: '边长 a（球心角）', en: 'Side a (angle at the centre)' },
  phi: { de: 'Breitengrad φ beider Orte', zh: '两地的纬度 φ', en: 'Latitude φ of both places' },
  dl: { de: 'Längenunterschied Δλ', zh: '经度差 Δλ', en: 'Difference in longitude Δλ' },
  gc: { de: 'Großkreis zeigen', zh: '显示大圆', en: 'Show the great circle' },
  triInfo: { de: 'Jeder Winkel {A} · Winkelsumme {S} · Überschuss {E} · {P} der Kugeloberfläche', zh: '每个角 {A} · 内角和 {S} · 超出 {E} · 占球面的 {P}', en: 'Each angle {A} · angle sum {S} · excess {E} · {P} of the sphere' },
  triHidden: { de: 'Jeder Winkel ? · Winkelsumme ?', zh: '每个角 ? · 内角和 ?', en: 'Each angle ? · angle sum ?' },
  par: { de: 'entlang des Breitenkreises', zh: '沿纬线', en: 'along the parallel' },
  gcl: { de: 'entlang des Großkreises', zh: '沿大圆', en: 'along the great circle' },
  plane: { de: 'in der Ebene', zh: '平面上', en: 'in the plane' },
  sphere: { de: 'auf der Kugel', zh: '球面上', en: 'on the sphere' },
  sum: { de: 'Summe', zh: '和', en: 'sum' },
  pole: { de: 'Nordpol', zh: '北极', en: 'North Pole' },
  schemT: { de: 'Ebene und Kugel im Vergleich', zh: '平面与球面对比', en: 'Plane and sphere compared' },
  schemR: { de: 'Karte (Breite nach oben, Länge nach rechts)', zh: '地图（纬度向上，经度向右）', en: 'Map (latitude up, longitude right)' },
  hint: { de: 'Ziehen: Kugel drehen', zh: '拖动：转动球体', en: 'Drag: turn the globe' }
};
const R_EARTH = 6371, D2R = Math.PI / 180;
export const angleA = a => Math.acos(Math.cos(a * D2R) / (1 + Math.cos(a * D2R))) / D2R;
export const parLen = (phi, dl) => R_EARTH * Math.cos(phi * D2R) * dl * D2R;
export const gcLen = (phi, dl) => { const s = Math.sin(phi * D2R), c = Math.cos(phi * D2R); return R_EARTH * Math.acos(Math.min(1, s * s + c * c * Math.cos(dl * D2R))); };
const num = (x, d = 1) => { const s = x.toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const km = x => Math.round(x).toLocaleString(I18N.lang === 'de' ? 'de-DE' : 'en-US') + ' km';

function makeFlat(init) {
  const st = Object.assign({ mode: 'triangle', a: 40, phi: 50, dl: 120, gc: false, hide: false, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() {
    if (st.mode === 'triangle' && !st.hide && st.a === 90) see('octant');
    if (st.mode === 'triangle' && !st.hide && st.a <= 10) see('small');
    if (st.mode === 'route' && st.gc) see('gc');
    if (st.mode === 'route' && st.gc && st.dl === 180 && st.phi > 0) see('pole');
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'sphere-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['triangle', 'route'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode')) return; st.mode = v; update(); } });
    ctl.a = Controls.slider({ label: () => T(STR.a), min: 5, max: 100, step: 1, value: st.a, format: v => v + '°', onChange: v => { if (locked('a')) return; st.a = v; update(); } });
    ctl.phi = Controls.slider({ label: () => T(STR.phi), min: 0, max: 70, step: 1, value: st.phi, format: v => v + '°', onChange: v => { if (locked('phi')) return; st.phi = v; update(); } });
    ctl.dl = Controls.slider({ label: () => T(STR.dl), min: 30, max: 180, step: 1, value: st.dl, format: v => v + '°', onChange: v => { if (locked('dl')) return; st.dl = v; update(); } });
    ctl.gc = Controls.toggle({ label: () => T(STR.gc), value: st.gc, onChange: v => { if (locked('gc')) { ctl.gc.set(st.gc); return; } st.gc = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.a.el, ctl.phi.el, ctl.dl.el, ctl.gc.el), readout);
  }
  function drawTriangle(s) {
    svg.setAttribute('viewBox', '0 0 340 170');
    const A = angleA(st.a), hid = st.hide;
    const tri = (cx, bulge, angTxt, sumTxt, title, colour) => {
      const P = [[cx, 30], [cx - 62, 132], [cx + 62, 132]], c = [cx, 98];
      let d = `M${P[0][0]},${P[0][1]}`;
      for (let i = 0; i < 3; i++) {
        const p = P[i], q = P[(i + 1) % 3], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        const k = [m[0] + (m[0] - c[0]) * bulge, m[1] + (m[1] - c[1]) * bulge];
        d += ` Q${k[0].toFixed(1)},${k[1].toFixed(1)} ${q[0]},${q[1]}`;
      }
      s.el('path', { d, style: `fill:${colour};fill-opacity:.18;stroke:${colour};stroke-width:2.2` });
      [[cx, 54], [cx - 40, 124], [cx + 40, 124]].forEach(([x, y]) => s.txt(x, y, angTxt, 12, 'middle', 'var(--text)', 600));
      s.txt(cx, 156, T(STR.sum) + ' ' + sumTxt, 13, 'middle', colour, 700);
      s.txt(cx, 16, T(title), 11, 'middle', 'var(--muted)', 600);
    };
    tri(85, 0, '60°', '180°', STR.plane, '#2f6fae');
    // the bulge grows with the excess (only a picture: on the sphere the sides are straight – they are great circles)
    tri(255, hid ? 0.25 : Math.min(0.9, (A - 60) / 60 * 0.75), hid ? '?' : num(A) + '°', hid ? '?' : num(3 * A) + '°', STR.sphere, '#d9822b');
  }
  // equirectangular map: x = Δλ relative to the middle, y = latitude
  function drawRoute(s) {
    svg.setAttribute('viewBox', '0 0 340 170');
    const X = l => 170 + l * 1.6, Y = f => 150 - f * 1.5;
    for (let f = 0; f <= 90; f += 30) { s.el('line', { x1: 20, x2: 320, y1: Y(f), y2: Y(f), style: 'stroke:var(--line);stroke-width:1' }); s.txt(16, Y(f) + 4, f + '°', 10, 'end', 'var(--muted)', 500); }
    s.txt(170, Y(90) - 6, T(STR.pole), 11, 'middle', 'var(--muted)', 600);
    const h = st.dl / 2;
    s.el('line', { x1: X(-h), x2: X(h), y1: Y(st.phi), y2: Y(st.phi), style: 'stroke:#d9822b;stroke-width:3' });
    if (st.gc) {
      const pts = gcPoints(st.phi, st.dl, 60).map(([f, l]) => `${X(l).toFixed(1)},${Y(f).toFixed(1)}`);
      s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:3' });
    }
    [[-h, 'A'], [h, 'B']].forEach(([l, n]) => { s.el('circle', { cx: X(l), cy: Y(st.phi), r: 5, style: 'fill:#24302c' }); s.txt(X(l), Y(st.phi) + 18, n, 12, 'middle', 'var(--text)', 700); });
  }
  function update() {
    compute();
    const m = st.mode;
    ctl.mode.set(m); ctl.mode.disable(locked('mode'));
    ctl.a.set(st.a); ctl.a.disable(locked('a')); ctl.a.el.style.display = m === 'triangle' ? '' : 'none';
    ctl.phi.set(st.phi); ctl.phi.disable(locked('phi')); ctl.phi.el.style.display = m === 'route' ? '' : 'none';
    ctl.dl.set(st.dl); ctl.dl.disable(locked('dl')); ctl.dl.el.style.display = m === 'route' ? '' : 'none';
    ctl.gc.set(st.gc); ctl.gc.disable(locked('gc')); ctl.gc.el.style.display = m === 'route' ? '' : 'none';
    svg.innerHTML = '';
    const s = svgKit(svg);
    if (m === 'triangle') {
      drawTriangle(s);
      const A = angleA(st.a), E = 3 * A - 180;
      readout.textContent = st.hide ? T(STR.triHidden) : T(STR.triInfo).replace('{A}', num(A) + '°').replace('{S}', num(3 * A) + '°').replace('{E}', num(E) + '°').replace('{P}', num(E / 720 * 100, E < 7.2 ? 2 : 1) + ' %');
    } else {
      drawRoute(s);
      readout.textContent = T(STR.par) + ': ' + km(parLen(st.phi, st.dl)) + (st.gc ? ' · ' + T(STR.gcl) + ': ' + km(gcLen(st.phi, st.dl)) : '');
    }
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'a', 'phi', 'dl'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('gc' in cfg) st.gc = !!cfg.gc;
      st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}
// points [lat, lon] (deg, lon relative to the middle) on the great circle from (φ, −Δλ/2) to (φ, +Δλ/2)
function gcPoints(phi, dl, n) {
  const dir = (f, l) => [Math.cos(f * D2R) * Math.cos(l * D2R), Math.sin(f * D2R), Math.cos(f * D2R) * Math.sin(l * D2R)];
  const p = dir(phi, -dl / 2), q = dir(phi, dl / 2), om = Math.acos(Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2])), out = [];
  if (Math.sin(om) < 1e-6) { for (let i = 0; i <= n; i++) out.push([0, -dl / 2 + dl * i / n]); return out; } // φ = 0: the equator itself
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = Math.sin((1 - t) * om) / Math.sin(om), b = Math.sin(t * om) / Math.sin(om);
    const v = [a * p[0] + b * q[0], a * p[1] + b * q[1], a * p[2] + b * q[2]];
    out.push([Math.asin(Math.max(-1, Math.min(1, v[1]))) / D2R, Math.atan2(v[2], v[0]) / D2R]);
  }
  return out;
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RS = 0.42, C = V3(0, 0.5, 0), LAM0 = 62; // LAM0: longitude that faces the camera

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.75, 1.45, 1.35), target: V3(0, 0.52, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 2.6 });
  const { scene } = bench;
  const globe = new THREE.Mesh(new THREE.SphereGeometry(RS, 64, 48), new THREE.MeshStandardMaterial({ color: 0xdfe8ee, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 }));
  globe.position.copy(C); globe.castShadow = true; scene.add(globe);
  // grid: parallels every 30°, meridians every 30°; equator darker
  const gridMat = new THREE.LineBasicMaterial({ color: 0x9aa8b2 }), eqMat = new THREE.LineBasicMaterial({ color: 0x55636c });
  const dirLL = (f, l, r = RS) => V3(Math.cos(f * D2R) * Math.cos(l * D2R), Math.sin(f * D2R), Math.cos(f * D2R) * Math.sin(l * D2R)).multiplyScalar(r).add(C);
  for (let f = -60; f <= 60; f += 30) { const pts = []; for (let l = 0; l <= 360; l += 4) pts.push(dirLL(f, l, RS * 1.002)); scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), f === 0 ? eqMat : gridMat)); }
  for (let l = 0; l < 360; l += 30) { const pts = []; for (let f = -90; f <= 90; f += 4) pts.push(dirLL(f, l, RS * 1.002)); scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridMat)); }
  const triGroup = new THREE.Group(), routeGroup = new THREE.Group(); scene.add(triGroup, routeGroup);
  const N = 28;
  const patchGeo = new THREE.BufferGeometry();
  patchGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * (N + 2) / 2 * 3), 3));
  { const idx = [], row = i => i * (i + 1) / 2; for (let i = 0; i < N; i++) for (let j = 0; j <= i; j++) { idx.push(row(i) + j, row(i + 1) + j, row(i + 1) + j + 1); if (j < i) idx.push(row(i) + j, row(i + 1) + j + 1, row(i) + j + 1); } patchGeo.setIndex(idx); }
  const patch = new THREE.Mesh(patchGeo, new THREE.MeshStandardMaterial({ color: 0xd9822b, roughness: 0.6, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
  triGroup.add(patch);
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xb4561c, roughness: 0.4 });
  const parMat = new THREE.MeshStandardMaterial({ color: 0xd9822b, roughness: 0.4 }), gcMat = new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.4 });
  let edges = [], routes = [];
  const dotGeo = new THREE.SphereGeometry(0.016, 14, 10), dotMat = new THREE.MeshStandardMaterial({ color: 0x24302c });
  const corners = [0, 1, 2].map(() => { const d = new THREE.Mesh(dotGeo, dotMat); triGroup.add(d); return d; });
  const ends = [0, 1].map(() => { const d = new THREE.Mesh(dotGeo, dotMat); routeGroup.add(d); return d; });
  const labs = [0, 1, 2].map(() => bench.label(C.clone(), { offset: V3(0, 0.05, 0) }));
  const tube = (pts, mat, group, r = 0.0055) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(8, pts.length * 2), r, 8, false), mat); group.add(m); return m; };
  const clear = list => { list.forEach(m => { m.parent.remove(m); m.geometry.dispose(); }); return []; };
  const slerp = (p, q, t) => { const om = p.angleTo(q); if (om < 1e-6) return p.clone(); return p.clone().multiplyScalar(Math.sin((1 - t) * om) / Math.sin(om)).addScaledVector(q, Math.sin(t * om) / Math.sin(om)); };
  let key = '';

  function sync() {
    const st = flat.state, k = [st.mode, st.a, st.phi, st.dl, st.gc, st.hide].join('|');
    triGroup.visible = st.mode === 'triangle'; routeGroup.visible = st.mode === 'route';
    if (k === key) return; key = k;
    if (st.mode === 'triangle') {
      const A = angleA(st.a);
      const U = [V3(0, 1, 0), dirLL(90 - st.a, LAM0 - A / 2, 1).sub(C).normalize(), dirLL(90 - st.a, LAM0 + A / 2, 1).sub(C).normalize()];
      // the patch: central projection of the flat triangle = exactly the spherical triangle
      const pos = patchGeo.attributes.position, v = new THREE.Vector3(); let n = 0;
      for (let i = 0; i <= N; i++) for (let j = 0; j <= i; j++) {
        const b = i / N, c = j / N; // weights: U0 (1−b), U1 (b−c), U2 c
        v.copy(U[0]).multiplyScalar(1 - b).addScaledVector(U[1], b - c).addScaledVector(U[2], c).normalize().multiplyScalar(RS * 1.004).add(C);
        pos.setXYZ(n++, v.x, v.y, v.z);
      }
      pos.needsUpdate = true; patchGeo.computeVertexNormals(); patchGeo.computeBoundingSphere();
      edges = clear(edges);
      for (let i = 0; i < 3; i++) { const p = U[i], q = U[(i + 1) % 3], pts = []; for (let t = 0; t <= 24; t++) pts.push(slerp(p, q, t / 24).multiplyScalar(RS * 1.006).add(C)); edges.push(tube(pts, edgeMat, triGroup)); }
      U.forEach((u, i) => corners[i].position.copy(u).multiplyScalar(RS * 1.006).add(C));
      // angle labels just inside each corner; for a small triangle one label at the middle
      const mid = U[0].clone().add(U[1]).add(U[2]).normalize(), txt = st.hide ? '?' : num(A) + '°';
      if (st.a >= 30) U.forEach((u, i) => { labs[i].retarget(slerp(u, mid, 0.3).multiplyScalar(RS * 1.01).add(C)); labs[i].text = txt; labs[i].show(true); });
      else { labs[0].retarget(mid.clone().multiplyScalar(RS * 1.01).add(C)); labs[0].text = '3 × ' + txt; labs[0].show(true); labs[1].show(false); labs[2].show(false); }
    } else {
      labs.forEach(l => l.show(false));
      routes = clear(routes);
      const h = st.dl / 2, par = [];
      for (let i = 0; i <= 60; i++) par.push(dirLL(st.phi, LAM0 - h + st.dl * i / 60, RS * 1.006));
      routes.push(tube(par, parMat, routeGroup));
      if (st.gc) routes.push(tube(gcPoints(st.phi, st.dl, 60).map(([f, l]) => dirLL(f, LAM0 + l, RS * 1.008)), gcMat, routeGroup));
      ends[0].position.copy(dirLL(st.phi, LAM0 - h, RS * 1.006)); ends[1].position.copy(dirLL(st.phi, LAM0 + h, RS * 1.006));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.sphere3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'triangle' ? STR.schemT : STR.schemR, STR.hint);
