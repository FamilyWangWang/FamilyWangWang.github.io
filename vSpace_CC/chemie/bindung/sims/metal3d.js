/* Atombau und Bindung – Metallbindung und Kugelpackungen / 金属键与密堆积 / metallic bonding and sphere packings
   (ES module).
   mode 'bond' : a block of metal cations (grey) in an electron gas (yellow dots), or a salt crystal (Na⁺ violet,
                 Cl⁻ green). "Shift" moves the upper half by one particle spacing: the metal is deformed but holds
                 together; in the salt, ions of equal charge come to lie on top of each other and the crystal breaks.
                 "Voltage" lets the electrons of the metal drift (electric current).
   mode 'stack': close-packed layers of spheres, 1…4 layers, order 'hcp' (A B A B, hexagonal) or 'fcc'
                 (A B C A, cubic close packing). Layer colours mark the position (A blue, B orange, C green).
                 'nb' highlights one sphere of the second layer and its touching neighbours (12 with 3 layers).
   apply(cfg) keys: mode, mat ('metal' | 'salt'), shifted (bool, no animation), volt, order, layers, nb, reset,
                    locked (any of 'mat', 'shift', 'volt', 'order', 'layers', 'nb')
   seen: 'volt', 'shift:<mat>', 'stack:<order>:<layers>', 'nb:<count>'
   Registers window.Sims.metal3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const STR = {
  mat: L3('Stoff', '物质', 'Substance'),
  metal: L3('Metall', '金属', 'metal'),
  salt: L3('Salzkristall', '盐晶体', 'salt crystal'),
  shift: L3('Schicht verschieben', '推动上层', 'Shift layer'),
  back: L3('Zurück', '复原', 'Reset'),
  volt: L3('Spannung anlegen', '接通电压', 'Apply voltage'),
  order: L3('Stapelfolge', '堆积顺序', 'Stacking order'),
  hcp: L3('A B A B …', 'A B A B …', 'A B A B …'),
  fcc: L3('A B C A …', 'A B C A …', 'A B C A …'),
  layers: L3('Schichten', '层数', 'Layers'),
  nb: L3('Nachbarn einer Kugel', '一个球的相邻球', 'Neighbours of one sphere'),
  roMetal: L3('Metall: positive Atomrümpfe im Elektronengas', '金属：电子气中的带正电的原子实', 'Metal: positive atomic cores in the electron gas'),
  roSalt: L3('Salz: Na⁺- und Cl⁻-Ionen im Wechsel', '盐：Na⁺ 和 Cl⁻ 离子交替排列', 'Salt: Na⁺ and Cl⁻ ions alternating'),
  roVolt: L3(' · Spannung an: Die Elektronen wandern – Strom fließt.', '· 接通电压：电子定向移动——有电流通过。', ' · Voltage on: the electrons drift – a current flows.'),
  roVoltS: L3(' · Spannung an: Im festen Salz gibt es keine frei beweglichen Ladungen – kein Strom.', '· 接通电压：固态盐中没有可以自由移动的电荷——没有电流。', ' · Voltage on: in the solid salt there are no freely moving charges – no current.'),
  roShM: L3(' · Verschoben: Der Block ist verformt, hält aber zusammen.', '· 推动之后：金属块变形了，但仍然连在一起。', ' · Shifted: the block is deformed but holds together.'),
  roShS: L3(' · Verschoben: Gleich geladene Ionen liegen übereinander, stoßen sich ab – der Kristall bricht.', '· 推动之后：同种电荷的离子上下相对，互相排斥——晶体破裂了。', ' · Shifted: ions of equal charge lie on top of each other and repel – the crystal breaks.'),
  roStack: L3('{n} Schicht(en) · Folge {seq}', '{n} 层 · 顺序 {seq}', '{n} layer(s) · order {seq}'),
  roNb: L3(' · markierte Kugel: {k} direkte Nachbarn', '· 标出的球：{k} 个直接相邻的球', ' · marked sphere: {k} direct neighbours'),
  roFill: L3(' · Raumerfüllung 74 %', '· 空间利用率 74%', ' · space filling 74 %'),
  rep: L3('Abstoßung!', '排斥！', 'Repulsion!'),
  topv: L3('Draufsicht: Lagen A, B, C', '俯视图：A、B、C 三种位置', 'Top view: positions A, B, C'),
  side: L3('Seitenansicht', '侧视图', 'Side view'),
  viewB: L3('Ziehen: drehen · grau: Atomrümpfe, gelb: Elektronen · violett Na⁺, grün Cl⁻', '拖动：旋转 · 灰色：原子实，黄色：电子 · 紫色 Na⁺，绿色 Cl⁻', 'Drag: rotate · grey: atomic cores, yellow: electrons · violet Na⁺, green Cl⁻'),
  viewS: L3('Ziehen: drehen · Kugeln in Lage A blau, B orange, C grün', '拖动：旋转 · A 位置的球为蓝色，B 为橙色，C 为绿色', 'Drag: rotate · spheres in position A blue, B orange, C green'),
  schemB: L3('Teilchenmodell', '粒子模型', 'Particle model'),
  schemS: L3('Kugelpackung', '球的堆积', 'Sphere packing')
};
const SEQ = { hcp: 'ABAB', fcc: 'ABCA' };

/* ---------- geometry of the close packing ---------- */
const D = 0.2, H = D * Math.sqrt(2 / 3), RL = 0.46;
const OFF = { A: [0, 0], B: [D / 2, D * Math.sqrt(3) / 6], C: [D / 2, -D * Math.sqrt(3) / 6] };
export function packing(order, n) {
  const pts = [];
  for (let l = 0; l < n; l++) {
    const t = SEQ[order][l], [ox, oz] = OFF[t];
    for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) {
      const x = (i + j / 2) * D + ox, z = j * D * Math.sqrt(3) / 2 + oz;
      if (x * x + z * z <= RL * RL) pts.push({ x, y: l * H, z, t, l });
    }
  }
  return pts;
}
/** index of the marked sphere (layer 2, nearest to the axis) and its neighbours */
export function neighbours(pts) {
  const cand = pts.filter(p => p.l === 1);
  if (!cand.length) return { c: -1, nb: [] };
  let best = cand[0]; cand.forEach(p => { if (p.x * p.x + p.z * p.z < best.x * best.x + best.z * best.z) best = p; });
  const c = pts.indexOf(best);
  const nb = pts.map((p, i) => i).filter(i => i !== c && Math.hypot(pts[i].x - best.x, pts[i].y - best.y, pts[i].z - best.z) < D * 1.01);
  return { c, nb };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'bond', mat: 'metal', p: 0, target: null, shifted: false, volt: false, order: 'fcc', layers: 2, nb: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bS;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const run = animator(st, 'p', 0.8, () => {
    if (st.target == null && st.p >= 1 && !st.shifted) { st.shifted = true; see('shift:' + st.mat); }
    update();
  });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.mat = Controls.segmented({ label: () => T(STR.mat), value: st.mat, options: ['metal', 'salt'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('mat') || st.target != null) { ctl.mat.set(st.mat); return; } st.mat = v; st.p = 0; st.shifted = false; update(); } });
    ctl.volt = Controls.toggle({ label: () => T(STR.volt), value: st.volt, onChange: v => { if (locked('volt')) { ctl.volt.set(st.volt); return; } st.volt = v; update(); } });
    bS = el('button', { type: 'button', class: 'btn btn-small', onclick: () => {
      if (locked('shift') || st.target != null) return;
      if (st.shifted) { st.shifted = false; st.p = 0; update(); return; }
      run(1); update();
    } });
    row = el('div', { class: 'lens-ctl' }, bS);
    ctl.order = Controls.segmented({ label: () => T(STR.order), value: st.order, options: ['hcp', 'fcc'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('order')) { ctl.order.set(st.order); return; } st.order = v; update(); } });
    ctl.layers = Controls.stepper({ label: () => T(STR.layers), min: 1, max: 4, value: st.layers, onChange: v => { if (locked('layers')) { ctl.layers.set(st.layers); return; } st.layers = v; update(); } });
    ctl.nb = Controls.toggle({ label: () => T(STR.nb), value: st.nb, onChange: v => { if (locked('nb')) { ctl.nb.set(st.nb); return; } st.nb = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mat.el, row, ctl.volt.el, ctl.order.el, ctl.layers.el, ctl.nb.el, readout);
  }
  function drawBond(s) {
    const salt = st.mat === 'salt', f = st.shifted ? 1 : st.p, gap = salt ? Math.max(0, f - 0.5) * 2 : 0;
    s.txt(170, 18, T(STR.side), 10, 'middle', 'var(--muted)', 600);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const up = r >= 2, x = 75 + c * 38 + (up ? 38 * f : 0), y = 150 - r * 30 - (up ? 18 * gap : 0);
      if (salt) {
        const na = (r + c) % 2 === 0;
        s.el('circle', { cx: x, cy: y, r: na ? 8 : 13, style: `fill:${na ? '#8a5cd0' : '#3f9a55'}` });
        s.txt(x, y + 4, na ? '+' : '−', 11, 'middle', '#fff', 700);
      } else {
        s.el('circle', { cx: x, cy: y, r: 12, style: 'fill:#9fa9b4' });
        s.txt(x, y + 4, '+', 11, 'middle', '#fff', 700);
      }
    }
    if (!salt) for (let k = 0; k < 26; k++) { const x = 62 + (k * 53) % 250 + (k % 3) * 4, y = 60 + (k * 37) % 100; s.el('circle', { cx: x, cy: y, r: 2.2, style: 'fill:#e0b000' }); }
    if (salt && f > 0.5) s.txt(170, 100 - 18 * gap, T(STR.rep), 11, 'middle', '#c4502f', 700);
    if (f > 0) { s.el('line', { x1: 30, y1: 50, x2: 58, y2: 50, style: 'stroke:#b8860b;stroke-width:2' }); s.el('path', { d: 'M64,50 l-8,-4 v8 z', style: 'fill:#b8860b' }); }
  }
  function drawStack(s) {
    s.txt(110, 18, T(STR.topv), 10, 'middle', 'var(--muted)', 600);
    const k = 40, cx = 110, cy = 100, h3 = Math.sqrt(3);
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      const x = cx + (i + j / 2) * k, y = cy + j * k * h3 / 2;
      if (Math.hypot(x - cx, y - cy) > 1.6 * k) continue;
      s.el('circle', { cx: x, cy: y, r: k / 2, style: 'fill:rgba(80,120,200,.18);stroke:#4f7ac8;stroke-width:1' });
      s.txt(x, y + 4, 'A', 10, 'middle', '#4f7ac8', 700);
    }
    [[0, 0], [-1, 0], [0, -1]].forEach(([i, j]) => { const x = cx + (i + j / 2) * k + k / 2, y = cy + j * k * h3 / 2 + k * h3 / 6; s.el('circle', { cx: x, cy: y, r: 7, style: 'fill:#d0802a' }); s.txt(x, y + 3.5, 'B', 9, 'middle', '#fff', 700); });
    [[0, 0], [-1, 0], [0, 1]].forEach(([i, j]) => { const x = cx + (i + j / 2) * k + k / 2, y = cy + j * k * h3 / 2 - k * h3 / 6; s.el('circle', { cx: x, cy: y, r: 7, style: 'fill:#3f9a55' }); s.txt(x, y + 3.5, 'C', 9, 'middle', '#fff', 700); });
    // side sequence
    const seq = SEQ[st.order].slice(0, st.layers), col = { A: '#4f7ac8', B: '#d0802a', C: '#3f9a55' };
    s.txt(282, 18, T(STR.side), 10, 'middle', 'var(--muted)', 600);
    [...seq].forEach((t, l) => { const y = 150 - l * 30, x = 282 + (t === 'A' ? -14 : t === 'B' ? 0 : 14); s.el('circle', { cx: x, cy: y, r: 12, style: `fill:${col[t]};opacity:.85` }); s.txt(x, y + 4, t, 10, 'middle', '#fff', 700); });
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg);
    if (st.mode === 'bond') drawBond(s); else drawStack(s);
  }
  function update() {
    const bond = st.mode === 'bond';
    [ctl.mat.el, row, ctl.volt.el].forEach(e => { e.style.display = bond ? '' : 'none'; });
    [ctl.order.el, ctl.layers.el, ctl.nb.el].forEach(e => { e.style.display = bond ? 'none' : ''; });
    ctl.mat.set(st.mat); ctl.mat.disable(locked('mat') || st.target != null);
    ctl.volt.set(st.volt); ctl.volt.disable(locked('volt'));
    bS.textContent = T(st.shifted ? STR.back : STR.shift); bS.disabled = locked('shift') || st.target != null;
    row.style.display = bond && !locked('shift') ? '' : 'none';
    ctl.order.set(st.order); ctl.order.disable(locked('order'));
    ctl.layers.set(st.layers); ctl.layers.disable(locked('layers'));
    ctl.nb.set(st.nb); ctl.nb.disable(locked('nb'));
    let ro;
    if (bond) {
      ro = T(st.mat === 'metal' ? STR.roMetal : STR.roSalt);
      if (st.volt) { ro += T(st.mat === 'metal' ? STR.roVolt : STR.roVoltS); if (st.mat === 'metal') see('volt'); }
      if (st.shifted) ro += T(st.mat === 'metal' ? STR.roShM : STR.roShS);
    } else {
      see(`stack:${st.order}:${st.layers}`);
      ro = T(STR.roStack).replace('{n}', st.layers).replace('{seq}', [...SEQ[st.order].slice(0, st.layers)].join(' '));
      if (st.nb && st.layers >= 2) { const k = neighbours(packing(st.order, st.layers)).nb.length; see('nb:' + k); ro += T(STR.roNb).replace('{k}', k); }
      if (st.layers >= 3) ro += T(STR.roFill);
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['mode', 'mat', 'volt', 'order', 'layers', 'nb']) if (k in cfg) st[k] = cfg[k];
      st.p = 0; st.target = null; st.shifted = !!cfg.shifted;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['mat', 'volt', 'order', 'layers', 'nb'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const S = 0.2, NX = 6, NY = 4, NZ = 3, CY = 0.42;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.5, 1.25, 2.5), target: V(0, 0.42, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const ball = new THREE.SphereGeometry(1, 24, 16);
  // bond mode
  const block = new THREE.Group(); scene.add(block);
  const mats = { metal: new THREE.MeshStandardMaterial({ color: 0x9fa9b4, metalness: 0.6, roughness: 0.35 }), na: new THREE.MeshStandardMaterial({ color: 0x8a5cd0, roughness: 0.4 }), cl: new THREE.MeshStandardMaterial({ color: 0x3f9a55, roughness: 0.4 }) };
  const parts = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) for (let k = 0; k < NZ; k++) {
    const m = new THREE.Mesh(ball, mats.metal); block.add(m);
    parts.push({ m, i, j, k, base: V((i - (NX - 1) / 2) * S, CY + (j - (NY - 1) / 2) * S, (k - (NZ - 1) / 2) * S) });
  }
  const eM = new THREE.MeshStandardMaterial({ color: 0xffd21a, emissive: 0xffb000, emissiveIntensity: 0.5 });
  const NE = 90, elecs = [];
  for (let n = 0; n < NE; n++) { const m = new THREE.Mesh(ball, eM); m.scale.setScalar(0.016); block.add(m); elecs.push({ m, p: V((Math.random() - 0.5) * NX * S, CY + (Math.random() - 0.5) * NY * S, (Math.random() - 0.5) * NZ * S) }); }
  const labRep = bench.label(V(0, CY + 0.1, (NZ / 2) * S), { offset: V(0, 0, 0) });
  // stack mode
  const stack = new THREE.Group(); scene.add(stack);
  const colL = { A: 0x4f7ac8, B: 0xd0802a, C: 0x3f9a55 };
  const smats = {}; for (const t in colL) smats[t] = new THREE.MeshStandardMaterial({ color: colL[t], roughness: 0.35, metalness: 0.1, transparent: true, opacity: 1 });
  const hiM = new THREE.MeshStandardMaterial({ color: 0xf2c230, emissive: 0x7a5a00, emissiveIntensity: 0.5, roughness: 0.3 });
  const cM = new THREE.MeshStandardMaterial({ color: 0xc4302a, emissive: 0x5a1010, emissiveIntensity: 0.4, roughness: 0.3 });
  const fade = {}; for (const t in colL) fade[t] = new THREE.MeshStandardMaterial({ color: colL[t], roughness: 0.4, transparent: true, opacity: 0.12, depthWrite: false });
  let skey = '';
  const labL = [0, 1, 2, 3].map(l => bench.label(V(-RL - 0.12, 0.2 + l * H, 0), { offset: V(0, 0, 0) }));
  let last = performance.now();
  function sync() {
    const st = flat.state, bond = st.mode === 'bond';
    block.visible = bond; stack.visible = !bond;
    labRep.show(false); labL.forEach(l => l.show(false));
    if (bond) {
      const salt = st.mat === 'salt', f = st.shifted ? 1 : st.p, gap = salt ? Math.max(0, f - 0.5) * 2 : 0;
      parts.forEach(q => {
        const up = q.j >= 2;
        q.m.position.copy(q.base); if (up) { q.m.position.x += S * f; q.m.position.y += 0.16 * gap; }
        if (salt) { const na = (q.i + q.j + q.k) % 2 === 0; q.m.material = na ? mats.na : mats.cl; q.m.scale.setScalar(na ? 0.046 : 0.08); }
        else { q.m.material = mats.metal; q.m.scale.setScalar(0.085); }
      });
      if (salt && f > 0.5) { labRep.show(true); labRep.text = T(STR.rep); labRep.retarget(V(S * f / 2, CY + 0.08 * gap, (NZ / 2) * S + 0.05)); }
      elecs.forEach(e => { e.m.visible = !salt; });
    } else {
      const k = `${st.order}|${st.layers}|${st.nb}`;
      if (k !== skey) {
        skey = k; stack.clear();
        const pts = packing(st.order, st.layers), nb = st.nb ? neighbours(pts) : { c: -1, nb: [] };
        pts.forEach((p, i) => {
          const on = nb.c < 0 || i === nb.c || nb.nb.includes(i);
          const m = new THREE.Mesh(ball, i === nb.c ? cM : nb.nb.includes(i) ? hiM : on ? smats[p.t] : fade[p.t]);
          m.scale.setScalar(D / 2 * 0.985); m.position.set(p.x, 0.22 + p.y, p.z); stack.add(m);
        });
      }
      [...SEQ[st.order].slice(0, st.layers)].forEach((t, l) => { labL[l].show(true); labL[l].text = t; });
    }
  }
  bench.onFrame(() => {
    const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
    const st = flat.state;
    if (st.mode !== 'bond' || st.mat !== 'metal') { if (st.target != null) sync(); return; }
    const f = st.shifted ? 1 : st.p, xmin = -NX / 2 * S, xmax = NX / 2 * S + S * f;
    elecs.forEach(e => {
      e.p.x += (Math.random() - 0.5) * 0.02 + (st.volt ? 0.25 * dt : 0); e.p.y += (Math.random() - 0.5) * 0.02; e.p.z += (Math.random() - 0.5) * 0.02;
      if (e.p.x > xmax) e.p.x = xmin; if (e.p.x < xmin) e.p.x = xmax;
      e.p.y = Math.max(CY - NY / 2 * S, Math.min(CY + NY / 2 * S, e.p.y)); e.p.z = Math.max(-NZ / 2 * S, Math.min(NZ / 2 * S, e.p.z));
      e.m.position.copy(e.p);
    });
    if (st.target != null) sync();
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.metal3d = init => wrap3d(makeFlat(init), createView, s => s.mode === 'bond' ? STR.schemB : STR.schemS, s => s.mode === 'bond' ? STR.viewB : STR.viewS);
