/* Raumgeometrie – Oberfläche der Kugel (Archimedes' Hutschachtel-Satz) / 球的表面积 / surface of the sphere (ES module).
   A sphere (r = 1) inside the cylinder that just encloses it (r, h = 2r).
   'zone' : a horizontal slab between heights a and a + h cuts a zone out of the sphere and a band out of the cylinder;
            both have the area 2π·r·h – wherever the slab is. h = 2 → whole sphere 4πr².
   'patch': a small patch at latitude φ and its horizontal projection onto the cylinder: on the sphere narrower (× cos φ),
            on the cylinder lower (× cos φ) – same area.
   apply(cfg) keys: mode, a (−1…1, lower edge), h (0.1…2), lat (0…75°), hide (areas '?'), reset, locked
   seen: 'same-h' (one h at 3 or more positions), 'whole' (h = 2), 'patch-eq' (φ ≤ 10°), 'patch-high' (φ ≥ 60°)
   Registers window.Sims.hatbox3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  mode: { de: 'Ansicht', zh: '看什么', en: 'View' },
  zone: { de: 'Streifen', zh: '一条带', en: 'Slab' },
  patch: { de: 'Kleiner Fleck', zh: '一小块', en: 'Small patch' },
  a: { de: 'Lage des Streifens', zh: '带的位置', en: 'Position of the slab' },
  h: { de: 'Höhe h des Streifens', zh: '带的高度 h', en: 'Height h of the slab' },
  lat: { de: 'Breitengrad φ', zh: '纬度 φ', en: 'Latitude φ' },
  zoneInfo: { de: 'h = {h} r · Kugelzone {A} · Zylinderband {B}', zh: 'h = {h} r · 球带 {A} · 圆柱带 {B}', en: 'h = {h} r · spherical zone {A} · cylinder band {B}' },
  patchInfo: { de: 'φ = {p}° · Fleck auf der Kugel {A} · auf dem Zylinder {B} · Kugel: Breite × {c}, Zylinder: Höhe × {c}', zh: 'φ = {p}° · 球面上的小块 {A} · 圆柱面上的 {B} · 球面：宽度 × {c}，圆柱面：高度 × {c}', en: 'φ = {p}° · patch on the sphere {A} · on the cylinder {B} · sphere: width × {c}, cylinder: height × {c}' },
  sph: { de: 'Kugel', zh: '球面', en: 'sphere' },
  cyl: { de: 'Zylinder', zh: '圆柱面', en: 'cylinder' },
  schemZ: { de: 'Von der Seite', zh: '侧视图', en: 'From the side' },
  schemP: { de: 'Die beiden Flecken, flach ausgebreitet', zh: '把两小块摊平', en: 'The two patches laid flat' }
};
const num = (x, d = 2) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toString(); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const DL = 0.5, DP = 12 * Math.PI / 180; // patch: longitude width (rad), latitude height (rad)
export const zoneArea = h => 2 * Math.PI * h;
export const patchAreas = latDeg => { const p = latDeg * Math.PI / 180; const s = DL * (Math.sin(p + DP) - Math.sin(p)); return [s, s]; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'zone', a: -0.3, h: 0.6, lat: 0, hide: false, pos: {}, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const clamp = () => { st.h = Math.min(2, Math.max(0.1, st.h)); st.a = Math.min(1 - st.h, Math.max(-1, st.a)); st.a = Math.round(st.a * 100) / 100; };
  function compute() {
    if (st.hide) return;
    if (st.mode === 'zone') {
      const k = st.h.toFixed(2), L = st.pos[k] = st.pos[k] || [], a = Math.round(st.a * 10) / 10;
      if (!L.includes(a)) L.push(a);
      if (L.length >= 3) see('same-h');
      if (st.h >= 1.999) see('whole');
    } else {
      if (st.lat <= 10) see('patch-eq');
      if (st.lat >= 60) see('patch-high');
    }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'hat-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['zone', 'patch'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode')) { ctl.mode.set(st.mode); return; } st.mode = v; update(); } });
    ctl.a = Controls.slider({ label: () => T(STR.a), min: -1, max: 0.9, step: 0.05, value: st.a, format: v => num(v) + ' r', onChange: v => { if (locked('a')) { ctl.a.set(st.a); return; } st.a = v; clamp(); update(); } });
    ctl.h = Controls.slider({ label: () => T(STR.h), min: 0.1, max: 2, step: 0.05, value: st.h, format: v => num(v) + ' r', onChange: v => { if (locked('h')) { ctl.h.set(st.h); return; } st.h = v; clamp(); update(); } });
    ctl.lat = Controls.slider({ label: () => T(STR.lat), min: 0, max: 75, step: 5, value: st.lat, format: v => v + '°', onChange: v => { if (locked('lat')) return; st.lat = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.a.el, ctl.h.el, ctl.lat.el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 170');
    if (st.mode === 'zone') {
      const R = 68, cx = 120, cy = 84, Y = y => cy - y * R, y1 = st.a, y2 = st.a + st.h;
      s.el('rect', { x: cx - R, y: cy - R, width: 2 * R, height: 2 * R, style: 'fill:none;stroke:#2f6fae;stroke-width:1.2' });
      s.el('circle', { cx, cy, r: R, style: 'fill:none;stroke:var(--muted);stroke-width:1.2' });
      s.el('rect', { x: cx - R - 6, y: Y(y2), width: 2 * R + 12, height: st.h * R, style: 'fill:rgba(47,111,174,.1);stroke:none' });
      const arc = (x, side) => { const pts = []; for (let i = 0; i <= 30; i++) { const y = y1 + (y2 - y1) * i / 30; pts.push([cx + side * Math.sqrt(Math.max(0, 1 - y * y)) * R, Y(y)]); } return pts.map(p => p.join(',')).join(' '); };
      [-1, 1].forEach(sd => {
        s.el('polyline', { points: arc(0, sd), style: 'fill:none;stroke:#e08a35;stroke-width:4;stroke-linecap:round' });
        s.el('line', { x1: cx + sd * R, y1: Y(y1), x2: cx + sd * R, y2: Y(y2), style: 'stroke:#2f6fae;stroke-width:4' });
      });
      [y1, y2].forEach(y => s.el('line', { x1: cx - R - 6, y1: Y(y), x2: cx + R + 6, y2: Y(y), style: 'stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3' }));
      s.el('line', { x1: cx + R + 16, y1: Y(y1), x2: cx + R + 16, y2: Y(y2), style: 'stroke:var(--text);stroke-width:1.2' });
      s.txt(cx + R + 22, (Y(y1) + Y(y2)) / 2 + 4, 'h', 13, 'start', 'var(--text)', 700);
      const A = st.hide ? '?' : num(2 * st.h, 2) + ' π r²';
      s.txt(262, 64, T(STR.sph), 12, 'middle', '#b4561c', 700); s.txt(262, 80, A, 13, 'middle', '#b4561c', 700);
      s.txt(262, 108, T(STR.cyl), 12, 'middle', '#2f6fae', 700); s.txt(262, 124, A, 13, 'middle', '#2f6fae', 700);
      return;
    }
    const p = st.lat * Math.PI / 180, c = Math.cos(p + DP / 2), K = 200;
    const ws = DL * c * K, hs = DP * K, wc = DL * K, hc = (Math.sin(p + DP) - Math.sin(p)) * K, base = 120;
    s.el('rect', { x: 85 - ws / 2, y: base - hs, width: ws, height: hs, style: 'fill:rgba(224,138,53,.6);stroke:#b4561c;stroke-width:1.5' });
    s.el('rect', { x: 250 - wc / 2, y: base - hc, width: wc, height: hc, style: 'fill:rgba(47,111,174,.45);stroke:#2f6fae;stroke-width:1.5' });
    const [A, B] = patchAreas(st.lat);
    s.txt(85, 146, T(STR.sph) + ': ' + (st.hide ? '?' : num(A, 3) + ' r²'), 12, 'middle', '#b4561c', 700);
    s.txt(250, 146, T(STR.cyl) + ': ' + (st.hide ? '?' : num(B, 3) + ' r²'), 12, 'middle', '#2f6fae', 700);
  }
  function update() {
    compute();
    const m = st.mode;
    ctl.mode.set(m); ctl.mode.disable(locked('mode'));
    ctl.a.set(st.a); ctl.a.disable(locked('a')); ctl.h.set(st.h); ctl.h.disable(locked('h')); ctl.lat.set(st.lat); ctl.lat.disable(locked('lat'));
    ctl.a.el.style.display = ctl.h.el.style.display = m === 'zone' ? '' : 'none'; ctl.lat.el.style.display = m === 'patch' ? '' : 'none';
    if (m === 'zone') { const A = st.hide ? '?' : num(2 * st.h, 2) + ' π r²'; readout.textContent = T(STR.zoneInfo).replace('{h}', num(st.h)).replace('{A}', A).replace('{B}', A); }
    else { const [A, B] = patchAreas(st.lat), c = num(Math.cos(st.lat * Math.PI / 180 + DP / 2)); readout.textContent = T(STR.patchInfo).replace('{p}', st.lat).replace('{A}', st.hide ? '?' : num(A, 3) + ' r²').replace('{B}', st.hide ? '?' : num(B, 3) + ' r²').split('{c}').join(c); }
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.pos = {}; }
      ['mode', 'a', 'h', 'lat'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      clamp();
      st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const R = 0.19, CY = R + 0.04; // radius in the scene, centre height

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.35, 0.75, 1.3), target: V3(0, CY, 0), fov: 34, minDistance: 0.5, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glass = (c, o) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 40), glass(0xd8c8a8, 0.35)); sphere.position.y = CY; scene.add(sphere);
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 2 * R, 64, 1, true), glass(0x9ab7d0, 0.14)); cyl.position.y = CY; scene.add(cyl);
  const rimMat = new THREE.LineBasicMaterial({ color: 0x2f6fae });
  const circle = (r, n = 96) => { const g = new THREE.BufferGeometry(), P = []; for (let i = 0; i <= n; i++) { const t = 2 * Math.PI * i / n; P.push(r * Math.cos(t), 0, r * Math.sin(t)); } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g; };
  [-1, 1].forEach(s => { const l = new THREE.Line(circle(R), rimMat); l.position.y = CY + s * R; scene.add(l); });
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.04, 32), new THREE.MeshStandardMaterial({ color: 0x6b5a45, roughness: 0.7 })); stand.position.y = 0.02; scene.add(stand);
  const zoneMat = new THREE.MeshStandardMaterial({ color: 0xe08a35, roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
  const bandMat = glass(0x2f6fae, 0.38);
  let zone = new THREE.Mesh(new THREE.BufferGeometry(), zoneMat), band = new THREE.Mesh(new THREE.BufferGeometry(), bandMat), ps = new THREE.Mesh(new THREE.BufferGeometry(), zoneMat), pc = new THREE.Mesh(new THREE.BufferGeometry(), bandMat);
  [zone, band, ps, pc].forEach(m => { m.position.y = CY; scene.add(m); });
  const rays = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x1d2b36 })); rays.position.y = CY; scene.add(rays);
  const labS = bench.label(V3(0, CY, 0), { offset: V3(0, 0, 0) }), labC = bench.label(V3(0, CY, 0), { offset: V3(0, 0, 0) });
  const PH = 1.95; // longitude facing the camera (SphereGeometry convention)
  let key = '';
  function sync() {
    const st = flat.state, m = st.mode, k2 = [m, st.a, st.h, st.lat, st.hide, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    zone.visible = band.visible = m === 'zone'; ps.visible = pc.visible = rays.visible = m === 'patch';
    if (m === 'zone') {
      const y1 = st.a, y2 = Math.min(1, st.a + st.h), t0 = Math.acos(Math.min(1, y2)), t1 = Math.acos(Math.max(-1, y1));
      zone.geometry.dispose(); zone.geometry = new THREE.SphereGeometry(R * 1.004, 64, 24, 0, 2 * Math.PI, t0, t1 - t0);
      band.geometry.dispose(); band.geometry = new THREE.CylinderGeometry(R * 1.002, R * 1.002, (y2 - y1) * R, 64, 1, true); band.position.y = CY + (y1 + y2) / 2 * R;
      const A = st.hide ? '?' : num(2 * st.h, 2) + ' π r²';
      labS.retarget(V3(-R * 0.62, CY + (y1 + y2) / 2 * R, R * 0.5)); labS.text = A; labS.show(true);
      labC.retarget(V3(R * 1.5, CY + (y1 + y2) / 2 * R, 0)); labC.text = A; labC.show(true);
    } else {
      const p = st.lat * Math.PI / 180, t0 = Math.PI / 2 - (p + DP), y1 = Math.sin(p), y2 = Math.sin(p + DP);
      ps.geometry.dispose(); ps.geometry = new THREE.SphereGeometry(R * 1.004, 12, 6, PH - DL / 2, DL, t0, DP);
      pc.geometry.dispose(); pc.geometry = new THREE.CylinderGeometry(R * 1.003, R * 1.003, (y2 - y1) * R, 12, 1, true, PH - DL / 2 - Math.PI / 2, DL); pc.position.y = CY + (y1 + y2) / 2 * R;
      const P = [];
      [PH - DL / 2, PH + DL / 2].forEach(ph => [p, p + DP].forEach(q => { const c = Math.cos(q), x = -Math.cos(ph), z = Math.sin(ph), y = Math.sin(q) * R; P.push(x * c * R, y, z * c * R, x * R * 1.003, y, z * R * 1.003); }));
      rays.geometry.dispose(); rays.geometry = new THREE.BufferGeometry(); rays.geometry.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      const [A, B] = patchAreas(st.lat);
      labS.show(false);
      labC.retarget(V3(-Math.cos(PH) * R * 1.25, CY + (y1 + y2) / 2 * R + 0.05, Math.sin(PH) * R * 1.25)); labC.text = st.hide ? '?' : num(A, 3) + ' r² = ' + num(B, 3) + ' r²'; labC.show(true);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.hatbox3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'zone' ? STR.schemZ : STR.schemP);
