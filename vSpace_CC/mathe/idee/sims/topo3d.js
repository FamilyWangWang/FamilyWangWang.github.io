/* Mathematische Intuition – Möbiusband und Torus / 莫比乌斯带与环面 / Möbius band and torus (ES module).
   'band' : a paper band with tw half twists (0 = ring, 1 = Möbius band). An ant walks along the middle line and paints
            the side it walks on (one lap on the ring, two laps on the Möbius band – after one lap it is on the back).
            "cut" (0 → 1) cuts along the middle line and pulls the result apart: ring → two rings; Möbius band → ONE band,
            twice as long, with two full twists.
   'euler': a mesh on a sphere-like surface or on a torus, grid nu × nv; readout V − E + F (2 for the sphere, 0 for the torus,
            whatever the grid).
   Band: centre line C(u) = R·(cos u, 0, sin u) + lift; width direction turns by tw·u/2 in the plane (up, radial).
   apply(cfg) keys: mode, tw, ant (0…laps, jumps), cut (0 / 1, jumps), shape ('sphere' / 'torus'), nu, nv, hide (result shown as '?'), reset, locked
   state: …, seen ('ant-0', 'ant-1', 'cut-0', 'cut-1', 'sphere', 'torus', 'sphere-grid', 'torus-grid' = grid changed and looked at)
   Registers window.Sims.topo3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from './wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  mode: { de: 'Versuch', zh: '实验', en: 'Experiment' },
  band: { de: 'Papierband', zh: '纸带', en: 'Paper band' },
  euler: { de: 'Ecken, Kanten, Flächen', zh: '顶点、棱、面', en: 'Vertices, edges, faces' },
  tw: { de: 'Band', zh: '纸带', en: 'Band' },
  ring: { de: 'Ring (ohne Drehung)', zh: '圆环（不扭）', en: 'Ring (no twist)' },
  moeb: { de: 'Möbiusband (halbe Drehung)', zh: '莫比乌斯带（扭半圈）', en: 'Möbius band (half twist)' },
  ant: { de: '▶ Ameise laufen lassen', zh: '▶ 让蚂蚁爬', en: '▶ Let the ant walk' },
  antAgain: { de: '↺ Neu anmalen', zh: '↺ 重新涂', en: '↺ Paint again' },
  cut: { de: '✂ Längs durchschneiden', zh: '✂ 沿中线剪开', en: '✂ Cut along the middle' },
  uncut: { de: '◀ Wieder ganz', zh: '◀ 复原', en: '◀ Back to whole' },
  shape: { de: 'Fläche', zh: '曲面', en: 'Surface' },
  sphere: { de: 'Kugel', zh: '球面', en: 'Sphere' },
  torus: { de: 'Torus (Ring mit Loch)', zh: '环面（有洞的圈）', en: 'Torus (ring with a hole)' },
  nu: { de: 'Teilung rundherum', zh: '环向分段', en: 'Divisions around' },
  nv: { de: 'Teilung quer', zh: '横向分段', en: 'Divisions across' },
  laps: { de: 'Runden der Ameise: {n}', zh: '蚂蚁爬了 {n} 圈', en: 'Laps of the ant: {n}' },
  painted1: { de: ' · angemalt: eine Seite – die andere ist noch weiß', zh: ' · 只涂了一面——另一面还是白的', en: ' · painted: one side – the other is still white' },
  paintedAll: { de: ' · angemalt: die ganze Fläche', zh: ' · 整个面都涂上了', en: ' · painted: the whole surface' },
  cut0: { de: 'Ergebnis: zwei getrennte Ringe', zh: '结果：两个分开的圆环', en: 'Result: two separate rings' },
  cut1: { de: 'Ergebnis: ein einziges Band, doppelt so lang, mit zwei ganzen Drehungen', zh: '结果：只有一条带子，长度是原来的两倍，扭了两整圈', en: 'Result: one single band, twice as long, with two full twists' },
  euler: { de: 'E − K + F = {V} − {E} + {F} = {X}', zh: 'V − E + F = {V} − {E} + {F} = {X}', en: 'V − E + F = {V} − {E} + {F} = {X}' },
  sV: { de: 'E', zh: 'V', en: 'V' }, sE: { de: 'K', zh: 'E', en: 'E' },
  nV: { de: 'Ecken', zh: '顶点', en: 'vertices' }, nE: { de: 'Kanten', zh: '棱', en: 'edges' }, nF: { de: 'Flächen', zh: '面', en: 'faces' },
  schem: { band: { de: 'Wie die Enden zusammengeklebt werden', zh: '两端怎样粘起来', en: 'How the ends are glued together' },
           euler: { de: 'Zählen', zh: '数一数', en: 'Counting' } }
};

/* ---------- meshes for the Euler mode ---------- */
export function eulerMesh(shape, nu, nv) {
  const V = [], E = [], F = [];
  if (shape === 'sphere') {
    const r = 0.42;
    V.push([0, r, 0]);
    for (let j = 1; j < nv; j++) for (let i = 0; i < nu; i++) {
      const th = Math.PI * j / nv, ph = 2 * Math.PI * i / nu;
      V.push([r * Math.sin(th) * Math.cos(ph), r * Math.cos(th), r * Math.sin(th) * Math.sin(ph)]);
    }
    V.push([0, -r, 0]);
    const id = (j, i) => 1 + (j - 1) * nu + ((i % nu) + nu) % nu, S = V.length - 1;
    for (let i = 0; i < nu; i++) {
      E.push([0, id(1, i)]); E.push([id(nv - 1, i), S]);
      F.push([0, id(1, i + 1), id(1, i)]); F.push([S, id(nv - 1, i), id(nv - 1, i + 1)]);
      for (let j = 1; j < nv; j++) E.push([id(j, i), id(j, i + 1)]);
      for (let j = 1; j < nv - 1; j++) { E.push([id(j, i), id(j + 1, i)]); F.push([id(j, i), id(j, i + 1), id(j + 1, i + 1), id(j + 1, i)]); }
    }
  } else {
    const R = 0.4, r = 0.17;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = 2 * Math.PI * i / nu, b = 2 * Math.PI * j / nv;
      V.push([(R + r * Math.cos(b)) * Math.cos(a), r * Math.sin(b), (R + r * Math.cos(b)) * Math.sin(a)]);
    }
    const id = (i, j) => (((i % nu) + nu) % nu) * nv + ((j % nv) + nv) % nv;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      E.push([id(i, j), id(i + 1, j)]); E.push([id(i, j), id(i, j + 1)]);
      F.push([id(i, j), id(i, j + 1), id(i + 1, j + 1), id(i + 1, j)]);
    }
  }
  return { V, E, F };
}

/* ---------- flat part: logic, controls, gluing diagram ---------- */
function makeFlat(init) {
  const st = Object.assign({ mode: 'band', tw: 0, ant: 0, cut: 0, target: null, shape: 'sphere', nu: 8, nv: 4, hide: false, seen: [], locked: [], gridMoved: false }, init);
  let api = null, ctl = {}, svg, readout, btnAnt, btnCut;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const laps = () => (st.tw % 2 ? 2 : 1);
  let what = 'ant';
  const anim = animator(st, 'ant', 0.35, () => update());
  const animCut = animator(st, 'cut', 0.5, () => update());

  function compute() {
    if (st.mode === 'band') {
      if (st.ant >= laps() - 1e-9 && st.target == null) see('ant-' + st.tw);
      if (st.cut >= 0.999 && st.target == null) see('cut-' + st.tw);
    } else {
      const m = eulerMesh(st.shape, st.nu, st.nv);
      st.res = { V: m.V.length, E: m.E.length, F: m.F.length };
      st.res.X = st.res.V - st.res.E + st.res.F;
      see(st.shape);
      if (st.gridMoved) see(st.shape + '-grid');
    }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'topo-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['band', 'euler'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode')) return; st.mode = v; st.target = null; update(); } });
    ctl.tw = Controls.segmented({ label: () => T(STR.tw), value: st.tw, options: [{ value: 0, label: () => T(STR.ring) }, { value: 1, label: () => T(STR.moeb) }],
      onChange: v => { if (locked('tw')) return; st.tw = v; st.ant = 0; st.cut = 0; st.target = null; update(); } });
    ctl.tw.el.classList.add('ctl-wrap');
    ctl.shape = Controls.segmented({ label: () => T(STR.shape), value: st.shape, options: ['sphere', 'torus'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('shape')) return; st.shape = v; st.gridMoved = false; update(); } });
    ctl.nu = Controls.stepper({ label: () => T(STR.nu), min: 3, max: 12, value: st.nu, onChange: v => { if (locked('grid')) return; st.nu = v; st.gridMoved = true; update(); } });
    ctl.nv = Controls.stepper({ label: () => T(STR.nv), min: 3, max: 8, value: st.nv, onChange: v => { if (locked('grid')) return; st.nv = v; st.gridMoved = true; update(); } });
    btnAnt = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => {
      if (locked('ant')) return;
      if (st.ant >= laps() - 1e-9) { st.ant = 0; update(); }
      what = 'ant'; anim(laps());
    } });
    btnCut = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('cut')) return; what = 'cut'; animCut(st.cut > 0.5 ? 0 : 1); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, ctl.tw.el, ctl.shape.el, el('div', { class: 'lens-ctl' }, btnAnt, btnCut, ctl.nu.el, ctl.nv.el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    if (st.mode === 'band') {
      svg.setAttribute('viewBox', '0 0 340 150');
      const x0 = 60, y0 = 30, w = 220, h = 70;
      s.el('rect', { x: x0, y: y0, width: w, height: h, style: 'fill:#e9eef2;stroke:#24302c;stroke-width:1.5' });
      const arrow = (x, up, col) => {
        const y1 = up ? y0 + h - 10 : y0 + 10, y2 = up ? y0 + 10 : y0 + h - 10;
        s.el('line', { x1: x, y1, x2: x, y2, style: `stroke:${col};stroke-width:3` });
        s.el('path', { d: `M${x - 7},${y2 + (up ? 10 : -10)} L${x},${y2} L${x + 7},${y2 + (up ? 10 : -10)}`, style: `fill:none;stroke:${col};stroke-width:3` });
      };
      arrow(x0, true, '#c44832'); arrow(x0 + w, st.tw % 2 === 0, '#c44832');
      s.txt(x0 - 12, y0 + 12, 'A', 13, 'end'); s.txt(x0 - 12, y0 + h, 'B', 13, 'end');
      s.txt(x0 + w + 12, y0 + 12, st.tw % 2 ? 'B' : 'A', 13, 'start'); s.txt(x0 + w + 12, y0 + h, st.tw % 2 ? 'A' : 'B', 13, 'start');
      s.el('line', { x1: x0, x2: x0 + w, y1: y0 + h / 2, y2: y0 + h / 2, style: 'stroke:#24302c;stroke-dasharray:6 4' });
      s.txt(x0 + w / 2, y0 + h + 30, T(st.tw % 2 ? { de: 'Enden verdreht zusammenkleben: A auf A, B auf B', zh: '两端翻转后粘合：A 对 A，B 对 B', en: 'Glue the ends flipped over: A to A, B to B' }
        : { de: 'Enden gerade zusammenkleben: A auf A, B auf B', zh: '两端直接粘合：A 对 A，B 对 B', en: 'Glue the ends straight: A to A, B to B' }), 13, 'middle', 'var(--muted)', 500);
    } else {
      svg.setAttribute('viewBox', '0 0 340 170');
      const r = st.res, rows = [[T(STR.nV), r.V], [T(STR.nE), r.E], [T(STR.nF), r.F]];
      rows.forEach(([n, v], i) => { s.txt(40, 34 + i * 30, n, 15, 'start'); s.txt(220, 34 + i * 30, (i === 1 ? '− ' : i === 2 ? '+ ' : '') + v, 15, 'end'); });
      s.el('line', { x1: 40, x2: 220, y1: 112, y2: 112, style: 'stroke:var(--line);stroke-width:1.5' });
      s.txt(220, 138, '= ' + (st.hide ? '?' : r.X), 17, 'end', r.X === 2 ? '#2f6fae' : '#c44832', 700);
    }
  }
  function update() {
    compute();
    const m = st.mode, busy = st.target != null;
    ctl.mode.set(m); ctl.mode.disable(locked('mode') || busy);
    ctl.tw.set(st.tw); ctl.tw.disable(locked('tw') || busy); ctl.tw.el.style.display = m === 'band' ? '' : 'none';
    ctl.shape.set(st.shape); ctl.shape.disable(locked('shape')); ctl.shape.el.style.display = m === 'euler' ? '' : 'none';
    ['nu', 'nv'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked('grid')); ctl[k].el.style.display = m === 'euler' ? '' : 'none'; });
    btnAnt.style.display = btnCut.style.display = m === 'band' ? '' : 'none';
    btnAnt.textContent = st.ant >= laps() - 1e-9 ? T(STR.antAgain) : T(STR.ant);
    btnAnt.disabled = locked('ant') || busy || st.cut > 0;
    btnCut.textContent = st.cut > 0.5 ? T(STR.uncut) : T(STR.cut);
    btnCut.disabled = locked('cut') || busy;
    if (m === 'band') {
      if (st.cut >= 0.999) readout.textContent = T(st.tw % 2 ? STR.cut1 : STR.cut0);
      else {
        const done = Math.floor(st.ant + 1e-9);
        readout.textContent = T(STR.laps).replace('{n}', done) + (st.ant > 0.02 ? (st.tw % 2 && st.ant >= 2 - 1e-9 ? T(STR.paintedAll) : st.ant >= 1 - 1e-9 && st.tw % 2 === 0 ? T(STR.painted1) : '') : '');
      }
    } else {
      const r = st.res;
      readout.textContent = T(STR.euler).replace('{V}', r.V).replace('{E}', r.E).replace('{F}', r.F).replace('{X}', st.hide ? '?' : r.X);
    }
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'tw', 'shape', 'nu', 'nv'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide;
      if ('ant' in cfg) { st.ant = cfg.ant; st.target = null; }
      if ('cut' in cfg) { st.cut = cfg.cut; st.target = null; }
      if ('shape' in cfg || 'nu' in cfg || 'nv' in cfg) st.gridMoved = false;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { if (what === 'ant') st.ant = st.target; else st.cut = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const RB = 0.55, W = 0.17, LIFT = 0.32, NU = 220, NV = 8;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
function bandPoint(u, v, tw, out = new THREE.Vector3()) {
  const th = tw * u / 2, c = Math.cos(u), s = Math.sin(u);
  // width direction: cos θ · up + sin θ · radial (θ = 0: an upright paper ring)
  return out.set(RB * c + v * Math.sin(th) * c, LIFT + v * Math.cos(th), RB * s + v * Math.sin(th) * s);
}
function bandNormal(u, tw, out = new THREE.Vector3()) {
  const th = tw * u / 2;
  // normal: cos θ · radial − sin θ · up
  return out.set(Math.cos(th) * Math.cos(u), -Math.sin(th), Math.cos(th) * Math.sin(u));
}
function gridGeo(nu, nv) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((nu + 1) * (nv + 1) * 3), 3));
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array((nu + 1) * (nv + 1) * 3), 3));
  const idx = [];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
    const a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  g.setIndex(idx);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.2, 1.9, 2.4), target: V3(0, 0.3, 0), fov: 34, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const paper = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.85, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1 });
  const paintMat = new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.6, side: THREE.DoubleSide });
  const cutMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide });
  const band = new THREE.Mesh(gridGeo(NU, NV), paper); band.castShadow = true;
  const paint = new THREE.Mesh(gridGeo(NU, 2), paintMat);
  const halfA = new THREE.Mesh(gridGeo(NU * 2, 4), cutMat), halfB = new THREE.Mesh(gridGeo(NU, 4), cutMat);
  [halfA, halfB].forEach(m => { m.castShadow = true; });
  const ant = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 10), new THREE.MeshStandardMaterial({ color: 0x8a1f12, roughness: 0.4 }));
  body.scale.set(1.5, 0.8, 1); ant.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 8), new THREE.MeshStandardMaterial({ color: 0x1d1d1d })); head.position.x = 0.04; ant.add(head);
  const bandGroup = new THREE.Group(); bandGroup.add(band, paint, halfA, halfB, ant); scene.add(bandGroup);
  // euler
  const eGroup = new THREE.Group(); eGroup.position.y = 0.5; scene.add(eGroup);
  let builtE = '', builtB = -1;
  const lab = bench.label(V3(0, LIFT + 0.3, 0), { offset: V3(0, 0.1, 0) });

  function fillBand(tw) {
    const pos = band.geometry.attributes.position, p = new THREE.Vector3();
    for (let i = 0; i <= NU; i++) for (let j = 0; j <= NV; j++) {
      bandPoint(2 * Math.PI * i / NU, -W + 2 * W * j / NV, tw, p);
      pos.setXYZ(i * (NV + 1) + j, p.x, p.y, p.z);
    }
    pos.needsUpdate = true; band.geometry.computeVertexNormals(); band.geometry.computeBoundingSphere();
  }
  function syncPaint(tw, a) {
    const pos = paint.geometry.attributes.position, p = new THREE.Vector3(), n = new THREE.Vector3(), umax = 2 * Math.PI * a;
    for (let i = 0; i <= NU; i++) {
      const u = umax * i / NU;
      bandNormal(u, tw, n);
      for (let j = 0; j <= 2; j++) { bandPoint(u, -W * 0.94 + W * 0.94 * j, tw, p); p.addScaledVector(n, 0.003); pos.setXYZ(i * 3 + j, p.x, p.y, p.z); }
    }
    pos.needsUpdate = true; paint.geometry.computeVertexNormals(); paint.geometry.computeBoundingSphere();
    paint.visible = a > 0.002;
    // the ant on the painted side, looking along the band
    const u = umax; bandPoint(u, 0, tw, p); bandNormal(u, tw, n);
    ant.position.copy(p).addScaledVector(n, 0.02);
    const tng = new THREE.Vector3(-Math.sin(u), 0, Math.cos(u));
    const m = new THREE.Matrix4().makeBasis(tng, n, new THREE.Vector3().crossVectors(tng, n));
    ant.quaternion.setFromRotationMatrix(m);
  }
  const colA = new THREE.Color(0x2f6fae), colB = new THREE.Color(0xe0a530), tmpC = new THREE.Color();
  function syncCut(tw, c) {
    const s = c * c * (3 - 2 * c), g = 0.02;
    const p0 = new THREE.Vector3(), p1 = new THREE.Vector3();
    if (tw % 2 === 0) {
      [[halfA, 1], [halfB, -1]].forEach(([m, sg]) => {
        const pos = m.geometry.attributes.position, col = m.geometry.attributes.color, nu = m === halfA ? NU * 2 : NU;
        for (let i = 0; i <= nu; i++) for (let j = 0; j <= 4; j++) {
          const u = 2 * Math.PI * i / nu, v = sg * (g + (W - g) * j / 4);
          bandPoint(u, v, tw, p0); p0.y += sg * s * 0.22;
          pos.setXYZ(i * 5 + j, p0.x, p0.y, p0.z);
          (sg > 0 ? colA : colB).toArray(col.array, (i * 5 + j) * 3);
        }
        pos.needsUpdate = true; col.needsUpdate = true; m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere();
      });
      halfB.visible = true;
    } else {
      // one strip: u in [0, 4π], v' in [g, W] (for u > 2π this is the other half of the band); pulled into a band of
      // twice the radius with four half twists
      const pos = halfA.geometry.attributes.position, col = halfA.geometry.attributes.color, nu = NU * 2;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= 4; j++) {
        const u = 4 * Math.PI * i / nu, v = g + (W - g) * j / 4;
        bandPoint(u, v, tw, p0);
        const U = u / 2, R2 = RB * 1.55, th = 4 * U / 2, vc = v - (g + W) / 2, cu = Math.cos(U), su = Math.sin(U);
        p1.set(R2 * cu + vc * Math.sin(th) * cu, LIFT + 0.05 + vc * Math.cos(th), R2 * su + vc * Math.sin(th) * su);
        p0.lerp(p1, s);
        pos.setXYZ(i * 5 + j, p0.x, p0.y, p0.z);
        tmpC.copy(colA).lerp(colB, i / nu).toArray(col.array, (i * 5 + j) * 3);
      }
      pos.needsUpdate = true; col.needsUpdate = true; halfA.geometry.computeVertexNormals(); halfA.geometry.computeBoundingSphere();
      halfB.visible = false;
    }
  }
  function buildEuler(st) {
    eGroup.clear();
    const m = eulerMesh(st.shape, st.nu, st.nv);
    const pos = [], idx = [];
    m.V.forEach(v => pos.push(...v));
    m.F.forEach(f => { if (f.length === 3) idx.push(f[0], f[1], f[2]); else idx.push(f[0], f[1], f[2], f[0], f[2], f[3]); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const faces = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.7, side: THREE.DoubleSide, flatShading: true, polygonOffset: true, polygonOffsetFactor: 1 }));
    faces.castShadow = true;
    const lp = []; m.E.forEach(([a, b]) => lp.push(...m.V[a], ...m.V[b]));
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
    const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x24302c }));
    const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.016, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc44832 }), m.V.length);
    const mt = new THREE.Matrix4(); m.V.forEach((v, i) => dots.setMatrixAt(i, mt.makeTranslation(v[0], v[1], v[2])));
    eGroup.add(faces, lines, dots);
    builtE = `${st.shape}|${st.nu}|${st.nv}`;
  }
  function sync() {
    const st = flat.state, band_ = st.mode === 'band';
    bandGroup.visible = band_; eGroup.visible = !band_;
    if (band_) {
      if (builtB !== st.tw) { fillBand(st.tw); builtB = st.tw; }
      const cutting = st.cut > 0.001;
      band.visible = !cutting; paint.visible = !cutting; ant.visible = !cutting;
      halfA.visible = cutting; halfB.visible = cutting && st.tw % 2 === 0;
      if (cutting) syncCut(st.tw, st.cut); else syncPaint(st.tw, st.ant);
      lab.show(false);
    } else {
      if (builtE !== `${st.shape}|${st.nu}|${st.nv}`) buildEuler(st);
      lab.retarget(V3(0, st.shape === 'sphere' ? 0.95 : 0.72, 0));
      lab.text = `${st.res.V} − ${st.res.E} + ${st.res.F} = ${st.hide ? '?' : st.res.X}`;
      lab.show(true);
    }
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.topo3d = init => wrap3d(makeFlat(init), createView, st => STR.schem[st.mode]);
window.Sims.topo3d.eulerMesh = eulerMesh; // testing aid
