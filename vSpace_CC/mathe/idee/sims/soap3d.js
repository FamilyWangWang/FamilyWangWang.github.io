/* Mathematische Intuition – Seifenhäute / 肥皂膜 / soap films (ES module).
   'pins' : two clear plates with 4 pins at the corners of a w × 1 rectangle (1 = 10 cm). Networks of film walls:
            'x' diagonals 2·√(w² + 1), 'u' three sides max + 2·min, 'soap' the film's own choice (Steiner tree):
            two triple points with 120° angles, length max(w, 1) + √3·min(w, 1). Choosing 'soap' animates the
            4-way crossing of 'x' splitting into two triple points.
   'rings': two coaxial rings of radius R, distance h. Film = catenoid r(z) = c·cosh(z/c), c the larger root of
            c·cosh(h/2c) = R. It exists up to h ≈ 1.3255 R (waist then ≈ 0.552 R); beyond it the film tears into two flat
            discs and stays so until it is dipped again. Film area π·c·(h + c·sinh(h/c)), straight tube 2π·R·h.
   apply(cfg) keys: mode, net ('x' / 'u' / 'soap'), w, h, reset, locked
   seen: 'soap' (film settled), 'wide' (soap, w ≥ 1.5), 'narrow' (soap, w ≤ 0.7), 'waist' (h ≥ 1, intact), 'pop'
   Registers window.Sims.soap3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from './wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const S3 = Math.sqrt(3), HCRIT = 1.3255;
const STR = {
  mode: { de: 'Versuch', zh: '实验', en: 'Experiment' },
  pins: { de: 'Stifte zwischen Platten', zh: '两板之间的小棍', en: 'Pins between plates' },
  rings: { de: 'Zwei Ringe', zh: '两个圆环', en: 'Two rings' },
  net: { de: 'Netz', zh: '连线方式', en: 'Network' },
  x: { de: 'Diagonalen', zh: '对角线', en: 'Diagonals' },
  u: { de: 'Drei Seiten', zh: '三条边', en: 'Three sides' },
  soap: { de: 'Seifenhaut', zh: '肥皂膜', en: 'Soap film' },
  w: { de: 'Breite des Rechtecks (Höhe 10 cm)', zh: '长方形的宽（高 10 cm）', en: 'Width of the rectangle (height 10 cm)' },
  h: { de: 'Abstand der Ringe h', zh: '两环间距 h', en: 'Distance of the rings h' },
  dip: { de: '↺ Neu eintauchen', zh: '↺ 重新蘸一次', en: '↺ Dip again' },
  len: { de: 'Länge der Seifenwände: {L}', zh: '肥皂膜墙的总长：{L}', en: 'Length of the film walls: {L}' },
  cmp: { de: ' (Diagonalen {X}, drei Seiten {U})', zh: '（对角线 {X}，三条边 {U}）', en: ' (diagonals {X}, three sides {U})' },
  ring: { de: 'h = {h} R · Taille {c} R · Seifenhaut {A} R² (gerades Rohr {B} R²)', zh: 'h = {h} R · 腰半径 {c} R · 肥皂膜 {A} R²（直圆筒 {B} R²）', en: 'h = {h} R · waist {c} R · film {A} R² (straight tube {B} R²)' },
  popped: { de: 'Die Haut ist gerissen – jetzt spannt sich in jedem Ring eine flache Scheibe.', zh: '肥皂膜破了——现在每个环里各绷着一张平的圆膜。', en: 'The film has torn – now a flat disc is stretched in each ring.' },
  schemP: { de: 'Von oben gesehen', zh: '俯视图', en: 'Seen from above' },
  schemR: { de: 'Von der Seite gesehen (gestrichelt: gerades Rohr)', zh: '侧视图（虚线：直圆筒）', en: 'Seen from the side (dashed: straight tube)' },
  waistL: { de: 'Taille', zh: '腰', en: 'waist' }
};
const num = (x, d = 1) => { const s = x.toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const cm = x => num(10 * x) + ' cm';
export const lenX = w => 2 * Math.sqrt(w * w + 1);
export const lenU = w => Math.max(w, 1) + 2 * Math.min(w, 1);
export const lenSoap = w => Math.max(w, 1) + S3 * Math.min(w, 1);
/** waist c (R = 1) of the catenoid between rings at distance h, or null if none exists */
export function waist(h) {
  if (h < 1e-9) return 1;
  const u = 1.19967864, cs = h / (2 * u);
  if (cs * Math.cosh(u) > 1 || h > HCRIT) return null;
  let lo = cs, hi = 1;
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (m * Math.cosh(h / (2 * m)) > 1) hi = m; else lo = m; }
  return (lo + hi) / 2;
}
export const filmArea = (h, c) => Math.PI * c * (h + c * Math.sinh(h / c));
/** the network as segments in rectangle coordinates (x 0…w, y 0…1); t morphs the soap film out of the 4-way crossing */
export function network(net, w, t = 1) {
  const P = [[0, 0], [w, 0], [w, 1], [0, 1]], C = [w / 2, 0.5];
  if (net === 'x') return { segs: P.map(p => [p, C]), joints: [] };
  if (net === 'u') return w >= 1 ? { segs: [[P[3], P[0]], [P[0], P[1]], [P[1], P[2]]], joints: [] } : { segs: [[P[0], P[1]], [P[1], P[2]], [P[2], P[3]]], joints: [] };
  const d = 0.5 / S3, lerp = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  let J1, J2, segs;
  if (w >= 1) { J1 = lerp(C, [d, 0.5]); J2 = lerp(C, [w - d, 0.5]); segs = [[P[0], J1], [P[3], J1], [J1, J2], [J2, P[1]], [J2, P[2]]]; }
  else { const e = w / 2 / S3; J1 = lerp(C, [w / 2, e]); J2 = lerp(C, [w / 2, 1 - e]); segs = [[P[0], J1], [P[1], J1], [J1, J2], [J2, P[2]], [J2, P[3]]]; }
  return { segs, joints: [J1, J2] };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'pins', net: 'x', w: 1, h: 0.5, t: 1, popped: false, target: null, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, btnDip;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const animT = animator(st, 't', 0.8, () => update());
  function compute() {
    if (st.mode === 'pins' && st.net === 'soap' && st.t >= 0.999 && st.target == null) {
      see('soap');
      if (st.w >= 1.5) see('wide');
      if (st.w <= 0.7) see('narrow');
    }
    if (st.mode === 'rings') {
      if (!st.popped && waist(st.h) == null) st.popped = true;
      if (st.popped) see('pop');
      else if (st.h >= 1) see('waist');
    }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'soap-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['pins', 'rings'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode') || st.target != null) { ctl.mode.set(st.mode); return; } st.mode = v; update(); } });
    ctl.net = Controls.segmented({ label: () => T(STR.net), value: st.net, options: ['x', 'u', 'soap'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('net') || st.target != null) { ctl.net.set(st.net); return; } st.net = v; if (v === 'soap') { st.t = 0; animT(1); } else st.t = 1; update(); } });
    ctl.w = Controls.slider({ label: () => T(STR.w), min: 0.5, max: 2, step: 0.1, value: st.w, format: v => cm(v), onChange: v => { if (locked('w')) return; st.w = v; update(); } });
    ctl.h = Controls.slider({ label: () => T(STR.h), min: 0.1, max: 1.4, step: 0.01, value: st.h, format: v => num(v, 2) + ' R', onChange: v => { if (locked('h')) return; st.h = v; update(); } });
    btnDip = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('h') || waist(st.h) == null) return; st.popped = false; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    ctl.net.el.classList.add('ctl-wrap');
    controls.append(ctl.mode.el, ctl.net.el, el('div', { class: 'lens-ctl' }, ctl.w.el, ctl.h.el, btnDip), readout);
  }
  function drawPins(s) {
    svg.setAttribute('viewBox', '0 0 340 180');
    const sc = Math.min(120, 260 / st.w), ox = 170 - st.w * sc / 2, oy = 150, X = p => ox + p[0] * sc, Y = p => oy - p[1] * sc;
    s.el('rect', { x: ox - 10, y: oy - sc - 10, width: st.w * sc + 20, height: sc + 20, rx: 6, style: 'fill:rgba(47,111,174,.06);stroke:var(--line)' });
    const { segs, joints } = network(st.net, st.w, st.t);
    const col = st.net === 'soap' ? '#8a5cb8' : st.net === 'x' ? '#2f6fae' : '#d9822b';
    segs.forEach(([a, b]) => s.el('line', { x1: X(a), y1: Y(a), x2: X(b), y2: Y(b), style: `stroke:${col};stroke-width:3.5;stroke-linecap:round` }));
    [[0, 0], [st.w, 0], [st.w, 1], [0, 1]].forEach(p => s.el('circle', { cx: X(p), cy: Y(p), r: 6, style: 'fill:#24302c' }));
    if (st.net === 'soap' && st.t >= 0.999) joints.forEach(j => { s.el('circle', { cx: X(j), cy: Y(j), r: 4, style: 'fill:#fff;stroke:#8a5cb8;stroke-width:2' }); });
    s.txt(170, 22, T(STR[st.net]) + ': ' + cm(st.net === 'x' ? lenX(st.w) : st.net === 'u' ? lenU(st.w) : lenSoap(st.w)), 13, 'middle', col, 700);
  }
  function drawRings(s) {
    svg.setAttribute('viewBox', '0 0 340 180');
    const sc = 78, cx = 170, cy = 92, hh = st.h / 2 * sc, c = waist(st.h);
    // straight tube for comparison
    [-1, 1].forEach(sg => s.el('line', { x1: cx + sg * sc, y1: cy - hh, x2: cx + sg * sc, y2: cy + hh, style: 'stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4' }));
    if (!st.popped && c != null) {
      [-1, 1].forEach(sg => {
        const pts = [];
        for (let i = 0; i <= 40; i++) { const z = -st.h / 2 + st.h * i / 40; pts.push(`${(cx + sg * c * Math.cosh(z / c) * sc).toFixed(1)},${(cy + z * sc).toFixed(1)}`); }
        s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#8a5cb8;stroke-width:3' });
      });
      s.el('line', { x1: cx - c * sc, y1: cy, x2: cx + c * sc, y2: cy, style: 'stroke:#8a5cb8;stroke-width:1;stroke-dasharray:2 3' });
      s.txt(cx, cy - 5, T(STR.waistL) + ' ' + num(c, 2) + ' R', 11, 'middle', '#8a5cb8', 600);
    } else [-1, 1].forEach(sg => s.el('line', { x1: cx - sc, y1: cy + sg * hh, x2: cx + sc, y2: cy + sg * hh, style: 'stroke:#8a5cb8;stroke-width:3' }));
    [-1, 1].forEach(sg => s.el('rect', { x: cx - sc - 6, y: cy + sg * hh - 3, width: 2 * sc + 12, height: 6, rx: 3, style: 'fill:#24302c' }));
  }
  function update() {
    compute();
    const m = st.mode, busy = st.target != null;
    ctl.mode.set(m); ctl.mode.disable(locked('mode') || busy);
    ctl.net.set(st.net); ctl.net.disable(locked('net') || busy); ctl.net.el.style.display = m === 'pins' ? '' : 'none';
    ctl.w.set(st.w); ctl.w.disable(locked('w')); ctl.w.el.style.display = m === 'pins' ? '' : 'none';
    ctl.h.set(st.h); ctl.h.disable(locked('h')); ctl.h.el.style.display = m === 'rings' ? '' : 'none';
    btnDip.textContent = T(STR.dip); btnDip.style.display = m === 'rings' && st.popped ? '' : 'none';
    btnDip.disabled = locked('h') || waist(st.h) == null;
    svg.innerHTML = '';
    const s = svgKit(svg);
    if (m === 'pins') {
      drawPins(s);
      const L = st.net === 'x' ? lenX(st.w) : st.net === 'u' ? lenU(st.w) : lenSoap(st.w);
      readout.textContent = T(STR.len).replace('{L}', cm(L)) + (st.net === 'soap' && st.t >= 0.999 ? T(STR.cmp).replace('{X}', cm(lenX(st.w))).replace('{U}', cm(lenU(st.w))) : '');
    } else {
      drawRings(s);
      const c = waist(st.h);
      readout.textContent = st.popped || c == null ? T(STR.popped)
        : T(STR.ring).replace('{h}', num(st.h, 2)).replace('{c}', num(c, 2)).replace('{A}', num(filmArea(st.h, c), 2)).replace('{B}', num(2 * Math.PI * st.h, 2));
    }
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'net', 'w', 'h'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('net' in cfg) { st.t = 1; st.target = null; }
      if ('h' in cfg || cfg.reset) st.popped = waist(st.h) == null;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const SP = 0.44, PY0 = 0.1, PY1 = 0.52;   // pins: 1 unit = SP; plates at y PY0 and PY1
const RR = 0.3, RY = 0.52;                 // rings: radius and centre height

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.55, 1.05, 1.45), target: V3(0, 0.36, 0), fov: 34, minDistance: 0.8, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  // ---- pins ----
  const pinsG = new THREE.Group(); scene.add(pinsG);
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xdfeaf0, roughness: 0.1, transparent: true, opacity: 0.28, depthWrite: false });
  const plates = [PY0, PY1].map(y => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.012, 1), plateMat); m.position.y = y; pinsG.add(m); return m; });
  const pinMat = new THREE.MeshStandardMaterial({ color: 0x3a3f3c, roughness: 0.35, metalness: 0.4 });
  const pins = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, PY1 - PY0, 12), pinMat); m.position.y = (PY0 + PY1) / 2; m.castShadow = true; pinsG.add(m); return m; });
  const film = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false });
  const wallMat = { x: film(0x2f6fae), u: film(0xd9822b), soap: film(0x9b7fd0) };
  const walls = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, PY1 - PY0 - 0.012), wallMat.x); m.position.y = (PY0 + PY1) / 2; pinsG.add(m); return m; });
  const angLabs = [0, 1].map(() => bench.label(V3(0, PY1, 0), { offset: V3(0, 0.07, 0) }));
  // ---- rings ----
  const ringsG = new THREE.Group(); scene.add(ringsG);
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x8a8f86, roughness: 0.3, metalness: 0.6 });
  const rings = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(RR, 0.007, 10, 64), wireMat); m.rotation.x = Math.PI / 2; m.castShadow = true; ringsG.add(m); return m; });
  const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1, 8), wireMat); holder.castShadow = true; ringsG.add(holder);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.02, 32), new THREE.MeshStandardMaterial({ color: 0x3a3f3c, roughness: 0.5 })); foot.position.set(RR + 0.12, 0.01, 0); ringsG.add(foot);
  const arms = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.12, 8), wireMat); m.rotation.z = Math.PI / 2; ringsG.add(m); return m; });
  const catMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.1, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
  const cat = new THREE.Mesh(new THREE.BufferGeometry(), catMat); ringsG.add(cat);
  const discs = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CircleGeometry(RR, 48), film(0x9b7fd0)); m.rotation.x = -Math.PI / 2; ringsG.add(m); return m; });
  const rainbow = [new THREE.Color(0xb07fd0), new THREE.Color(0x6fb3d9), new THREE.Color(0x8fd08a), new THREE.Color(0xe0c060), new THREE.Color(0xd98fb0)];
  let key = '';

  function sync() {
    const st = flat.state, k = [st.mode, st.net, st.w, st.h, st.popped, st.t.toFixed(3)].join('|');
    pinsG.visible = st.mode === 'pins'; ringsG.visible = st.mode === 'rings';
    if (k === key) return; key = k;
    if (st.mode === 'pins') {
      const w = st.w, toW = p => V3((p[0] - w / 2) * SP, 0, (0.5 - p[1]) * SP);
      plates.forEach(m => { m.scale.set((w + 0.35) * SP, 1, 1.35 * SP); });
      [[0, 0], [w, 0], [w, 1], [0, 1]].forEach((p, i) => { const v = toW(p); pins[i].position.x = v.x; pins[i].position.z = v.z; });
      const { segs, joints } = network(st.net, w, st.t);
      walls.forEach((m, i) => {
        const sg = segs[i];
        if (!sg) { m.visible = false; return; }
        const a = toW(sg[0]), b = toW(sg[1]), len = a.distanceTo(b);
        m.visible = len > 1e-4; m.material = wallMat[st.net];
        m.scale.x = Math.max(len, 1e-4);
        m.position.x = (a.x + b.x) / 2; m.position.z = (a.z + b.z) / 2;
        m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
      });
      angLabs.forEach((l, i) => {
        const on = st.net === 'soap' && st.t >= 0.999;
        if (on) { const v = toW(joints[i]); l.retarget(V3(v.x, PY1, v.z)); l.text = '120°'; }
        l.show(on);
      });
    } else {
      angLabs.forEach(l => l.show(false));
      const hS = st.h * RR, c = waist(st.h);
      rings[0].position.set(0, RY + hS / 2, 0); rings[1].position.set(0, RY - hS / 2, 0);
      const top = RY + hS / 2 + 0.06; holder.scale.y = top; holder.position.set(RR + 0.12, top / 2, 0);
      arms.forEach((m, i) => { m.position.set(RR + 0.06, RY + (i ? -1 : 1) * hS / 2, 0); });
      const intact = !st.popped && c != null;
      cat.visible = intact; discs.forEach((d, i) => { d.visible = !intact; d.position.set(0, RY + (i ? -1 : 1) * hS / 2, 0); });
      if (intact) {
        const pts = [];
        for (let i = 0; i <= 40; i++) { const z = -st.h / 2 + st.h * i / 40; pts.push(new THREE.Vector2(c * Math.cosh(z / c) * RR, RY + z * RR)); }
        cat.geometry.dispose();
        const g = new THREE.LatheGeometry(pts, 64), pos = g.attributes.position, cols = new Float32Array(pos.count * 3), col = new THREE.Color();
        for (let i = 0; i < pos.count; i++) {
          const f = Math.max(0, Math.min(1, (pos.getY(i) - (RY - hS / 2)) / Math.max(1e-6, hS))) * (rainbow.length - 1), i0 = Math.min(rainbow.length - 2, Math.floor(f));
          col.copy(rainbow[i0]).lerp(rainbow[i0 + 1], f - i0); cols.set([col.r, col.g, col.b], i * 3);
        }
        g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
        cat.geometry = g;
      }
    }
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.soap3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'pins' ? STR.schemP : STR.schemR);
