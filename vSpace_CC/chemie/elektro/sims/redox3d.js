/* Elektrochemie – Metall in Salzlösung / 金属放入盐溶液 / metal in a salt solution (ES module).
   Four metals Zn, Fe, Cu, Ag and the solutions of their ions (ZnSO₄, FeSO₄, CuSO₄, AgNO₃). A metal strip is dipped into
   a solution; it reacts exactly when the metal is less noble than the metal of the ions (series Zn < Fe < Cu < Ag).
   Left: the beaker – a deposit of the other metal grows on the strip, a blue Cu²⁺ solution gets paler.
   Right: a magnified piece of the metal surface – ions come close, electrons (yellow) jump from a metal atom to the
   ion(s), the atom leaves as an ion and the ion(s) settle on the surface as atoms. Ratio from the charges
   (e.g. Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag). Zn, Fe and Cu always form 2+ ions in this model, Ag forms Ag⁺.
   The schematic is the result table (row: metal, column: ions) filled with the tests done so far, plus the
   oxidation and reduction half-equations for the current pair once it has been tested.
   apply(cfg) keys: metal, ion ('Zn' | 'Fe' | 'Cu' | 'Ag'), done (show the pair after the test, no animation),
                    reset (clears seen), locked (any of 'metal', 'ion', 'dip')
   seen: 'dip:<metal>:<ion>:<+|->'
   Registers window.Sims.redox3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const MET = ['Zn', 'Fe', 'Cu', 'Ag'];
export const E0 = { Zn: -0.76, Fe: -0.44, Cu: 0.34, Ag: 0.8 };
export const Z = { Zn: 2, Fe: 2, Cu: 2, Ag: 1 };
export const reacts = (m, i) => m !== i && E0[m] < E0[i];
const gcd = (a, b) => b ? gcd(b, a % b) : a;
/** numbers of metal atoms, ions and electrons in one formula turnover */
export function ratio(m, i) { const g = gcd(Z[m], Z[i]); return { nm: Z[i] / g, ni: Z[m] / g, ne: Z[m] * Z[i] / g }; }
const SALT = { Zn: 'ZnSO₄', Fe: 'FeSO₄', Cu: 'CuSO₄', Ag: 'AgNO₃' };
const ION = { Zn: 'Zn²⁺', Fe: 'Fe²⁺', Cu: 'Cu²⁺', Ag: 'Ag⁺' };
const NAME = { Zn: L3('Zink', '锌', 'zinc'), Fe: L3('Eisen', '铁', 'iron'), Cu: L3('Kupfer', '铜', 'copper'), Ag: L3('Silber', '银', 'silver') };
const DEPO = {
  Zn: L3('grauem Zink', '灰色的锌', 'grey zinc'), Fe: L3('dunklem Eisen', '深色的铁', 'dark iron'),
  Cu: L3('rotbraunem Kupfer', '红褐色的铜', 'red-brown copper'), Ag: L3('glitzernden Silberkristallen', '闪亮的银晶体', 'glittering silver crystals')
};
const STR = {
  metal: L3('Metall', '金属', 'Metal'),
  sol: L3('Lösung', '溶液', 'Solution'),
  dip: L3('Eintauchen', '浸入', 'Dip in'),
  fresh: L3('Neuer Versuch', '重新实验', 'New test'),
  same: L3('{m} in {s}-Lösung: gleiches Metall – es ist keine Reaktion zu sehen.', '{m}放入 {s} 溶液：同一种金属——看不到任何反应。', '{m} in {s} solution: the same metal – no reaction can be seen.'),
  ready: L3('{m} über {s}-Lösung ({i}) – noch nicht eingetaucht.', '{m}悬在 {s} 溶液（{i}）上方——还没有浸入。', '{m} above {s} solution ({i}) – not dipped in yet.'),
  run: L3('{m} in {s}-Lösung …', '{m}浸在 {s} 溶液中……', '{m} in {s} solution …'),
  pos: L3('{m} in {s}-Lösung: Reaktion – der Streifen überzieht sich mit {d}.', '{m}放入 {s} 溶液：发生反应——金属条表面覆盖了一层{d}。', '{m} in {s} solution: reaction – the strip gets coated with {d}.'),
  posCu: L3(' Die blaue Farbe wird schwächer.', '蓝色变浅了。', ' The blue colour fades.'),
  neg: L3('{m} in {s}-Lösung: keine Reaktion – der Streifen bleibt blank.', '{m}放入 {s} 溶液：没有反应——金属条依然光亮。', '{m} in {s} solution: no reaction – the strip stays bright.'),
  none: L3('keine Reaktion', '不反应', 'no reaction'),
  ox: L3('Oxidation', '氧化', 'Oxidation'),
  red: L3('Reduktion', '还原', 'Reduction'),
  all: L3('Redox', '氧化还原', 'Redox'),
  rowL: L3('Metall', '金属', 'metal'),
  colL: L3('Ionen in der Lösung', '溶液中的离子', 'ions in the solution'),
  legend: L3('+ Reaktion   – keine Reaktion', '+ 反应   – 不反应', '+ reaction   – no reaction'),
  beaker: L3('{s}-Lösung', '{s} 溶液', '{s} solution'),
  zoom: L3('vergrößert: Metalloberfläche', '放大：金属表面', 'magnified: metal surface'),
  view: L3('Ziehen: drehen · links das Becherglas, rechts die Metalloberfläche stark vergrößert · gelb: Elektronen', '拖动：旋转 · 左边是烧杯，右边是放大很多倍的金属表面 · 黄色：电子', 'Drag: rotate · left the beaker, right the metal surface highly magnified · yellow: electrons'),
  schem: L3('Versuchstabelle', '实验记录表', 'Results table')
};
const fill = (s, m, i) => T(s).replace('{m}', T(NAME[m])).replace('{s}', SALT[i]).replace('{i}', ION[i]).replace('{d}', T(DEPO[i]));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

function makeFlat(init) {
  const st = Object.assign({ metal: 'Fe', ion: 'Cu', p: 0, target: null, busy: false, done: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bD, bN;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const fresh = () => { st.p = 0; st.target = null; st.busy = false; st.done = false; };
  const run = animator(st, 'p', 0.42, () => {
    if (st.p >= 1 && st.target == null && st.busy) { st.busy = false; st.done = true; st.p = 0; see('dip:' + st.metal + ':' + st.ion + ':' + (reacts(st.metal, st.ion) ? '+' : '-')); }
    update();
  });
  function dip() {
    if (st.busy || st.done || locked('dip') || st.metal === st.ion) return;
    st.busy = true; st.p = 0; run(1); update();
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.metal = Controls.segmented({ label: () => T(STR.metal), value: st.metal, options: MET.map(k => ({ value: k, label: () => cap(T(NAME[k])) + ' ' + k })),
      onChange: v => { if (locked('metal') || st.busy) { ctl.metal.set(st.metal); return; } st.metal = v; fresh(); update(); } });
    ctl.ion = Controls.segmented({ label: () => T(STR.sol), value: st.ion, options: MET.map(k => ({ value: k, label: () => SALT[k] })),
      onChange: v => { if (locked('ion') || st.busy) { ctl.ion.set(st.ion); return; } st.ion = v; fresh(); update(); } });
    ctl.metal.el.classList.add('ctl-wrap'); ctl.ion.el.classList.add('ctl-wrap');
    bD = el('button', { type: 'button', class: 'btn btn-small', onclick: dip });
    bN = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (st.busy) return; fresh(); update(); } });
    row = el('div', { class: 'lens-ctl' }, bD, bN);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.metal.el, ctl.ion.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), X0 = 44, W = 34, Y0 = 44, H = 26;
    s.txt(X0 + 2 * W, 14, T(STR.colL), 10, 'middle', 'var(--muted)', 600);
    s.txt(12, Y0 + 2 * H, T(STR.rowL), 10, 'middle', 'var(--muted)', 600).setAttribute('transform', `rotate(-90 12 ${Y0 + 2 * H})`);
    MET.forEach((k, c) => s.txt(X0 + W * c + W / 2, Y0 - 8, ION[k], 11, 'middle', 'var(--text)', 700));
    MET.forEach((m, r) => {
      const y = Y0 + H * r;
      s.txt(X0 - 8, y + H / 2 + 4, m, 11, 'end', 'var(--text)', 700);
      MET.forEach((i, c) => {
        const x = X0 + W * c, cur = m === st.metal && i === st.ion;
        s.el('rect', { x, y, width: W, height: H, style: `fill:${m === i ? 'rgba(127,127,127,.18)' : 'none'};stroke:var(--muted);stroke-width:${cur ? 0 : 0.6}` });
        const plus = st.seen.includes(`dip:${m}:${i}:+`), minus = st.seen.includes(`dip:${m}:${i}:-`);
        if (plus) s.txt(x + W / 2, y + H / 2 + 5, '+', 15, 'middle', '#2e8a4a', 700);
        else if (minus) s.txt(x + W / 2, y + H / 2 + 5, '–', 15, 'middle', 'var(--muted)', 700);
      });
    });
    const ci = MET.indexOf(st.ion), ri = MET.indexOf(st.metal);
    s.el('rect', { x: X0 + W * ci, y: Y0 + H * ri, width: W, height: H, style: 'fill:none;stroke:#b8860b;stroke-width:2' });
    s.txt(X0 + 2 * W, Y0 + 4 * H + 18, T(STR.legend), 10, 'middle', 'var(--muted)', 600);
    // half-equations for the current pair once tested
    const XE = 262;
    if (st.done && st.metal !== st.ion) {
      const m = st.metal, i = st.ion;
      if (reacts(m, i)) {
        const r = ratio(m, i), k = n => n > 1 ? n + ' ' : '';
        s.txt(XE, 46, T(STR.ox), 10, 'middle', '#c4502f', 700);
        s.txt(XE, 62, `${k(r.nm)}${m} → ${k(r.nm)}${ION[m]} + ${r.ne} e⁻`, 10.5, 'middle', 'var(--text)', 700);
        s.txt(XE, 88, T(STR.red), 10, 'middle', '#2f6fae', 700);
        s.txt(XE, 104, `${k(r.ni)}${ION[i]} + ${r.ne} e⁻ → ${k(r.ni)}${i}`, 10.5, 'middle', 'var(--text)', 700);
        s.txt(XE, 130, T(STR.all), 10, 'middle', 'var(--muted)', 700);
        s.txt(XE, 146, `${k(r.nm)}${m} + ${k(r.ni)}${ION[i]} → ${k(r.nm)}${ION[m]} + ${k(r.ni)}${i}`, 9.5, 'middle', 'var(--text)', 700);
      } else s.txt(XE, 96, T(STR.none), 12, 'middle', 'var(--muted)', 700);
    }
  }
  function update() {
    const busy = st.busy, same = st.metal === st.ion;
    ctl.metal.set(st.metal); ctl.ion.set(st.ion);
    ctl.metal.disable(locked('metal') || busy); ctl.ion.disable(locked('ion') || busy);
    bD.textContent = T(STR.dip); bN.textContent = T(STR.fresh);
    bD.disabled = busy || st.done || same || locked('dip');
    bN.disabled = busy || !st.done || locked('dip');
    row.style.display = locked('dip') ? 'none' : '';
    const m = st.metal, i = st.ion;
    readout.textContent = same ? fill(STR.same, m, i) : busy ? fill(STR.run, m, i) : !st.done ? fill(STR.ready, m, i)
      : reacts(m, i) ? fill(STR.pos, m, i) + (i === 'Cu' ? T(STR.posCu) : '') : fill(STR.neg, m, i);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('metal' in cfg) st.metal = cfg.metal;
      if ('ion' in cfg) st.ion = cfg.ion;
      fresh();
      if (cfg.done && st.metal !== st.ion) { st.done = true; see('dip:' + st.metal + ':' + st.ion + ':' + (reacts(st.metal, st.ion) ? '+' : '-')); }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.metal.relabel(); ctl.ion.relabel(); update(); }
  };
}

/* ---------- 3D ---------- */
const COL = { Zn: 0x9fa9b4, Fe: 0x5d6168, Cu: 0xc0683a, Ag: 0xc9ced4 };
const ICOL = { Zn: 0xf4f4f4, Fe: 0x5cbf6e, Cu: 0x2f7fe0, Ag: 0xf2e6c4 }; // ions coloured apart from the metal atoms
const SOLC = { Zn: 0xe9f1f4, Fe: 0xb9e0b9, Cu: 0x2f78d0, Ag: 0xe9f1f4 };
const BX = -0.6, PX = 0.55, PY = 0.56, LIQ = 0.5, R_AT = 0.04, R_ION = 0.03;
const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
const seg = (p, a, b) => smooth((p - a) / (b - a));
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.3, 2.55), target: V(0, 0.45, 0), fov: 34, minDistance: 1.2, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  // beaker
  const glassM = new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.72, 40, 1, true), glassM); beaker.position.set(BX, 0.37, 0); scene.add(beaker);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.3, 40), glassM); bottom.rotation.x = -Math.PI / 2; bottom.position.set(BX, 0.011, 0); scene.add(bottom);
  const liqM = new THREE.MeshStandardMaterial({ color: SOLC.Cu, transparent: true, opacity: 0.5, roughness: 0.15, depthWrite: false });
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, LIQ - 0.012, 40), liqM); liq.position.set(BX, 0.012 + (LIQ - 0.012) / 2, 0); scene.add(liq);
  // strip
  const SH = 0.6, SW = 0.12;
  const stripM = new THREE.MeshStandardMaterial({ color: COL.Fe, metalness: 0.75, roughness: 0.35 });
  const strip = new THREE.Mesh(new THREE.BoxGeometry(SW, SH, 0.016), stripM); scene.add(strip);
  // deposit: instanced bumps or needles on the lower part of the strip (strip-local coordinates)
  const depoM = new THREE.MeshStandardMaterial({ color: COL.Cu, metalness: 0.5, roughness: 0.6 });
  const N = 90, r0 = rng(7), spots = [];
  for (let k = 0; k < N; k++) spots.push({ x: (r0() - 0.5) * SW * 1.02, y: -SH / 2 + 0.02 + r0() * 0.36, side: r0() < 0.5 ? -1 : 1, s: 0.6 + 0.6 * r0(), a: (r0() - 0.5) * 1.2, b: r0() });
  const bumpG = new THREE.SphereGeometry(0.012, 8, 6), needleG = new THREE.ConeGeometry(0.006, 0.07, 5);
  needleG.translate(0, 0.035, 0);
  let depo = null, depoKind = '';
  const dummy = new THREE.Object3D();
  function setDepo(kind) {
    if (depoKind === kind) return; depoKind = kind;
    if (depo) { strip.remove(depo); depo.dispose(); }
    depo = new THREE.InstancedMesh(kind === 'Ag' ? needleG : bumpG, depoM, N); strip.add(depo);
  }
  function growDepo(f) {
    spots.forEach((sp, k) => {
      const g = Math.max(0, Math.min(1, f * 1.6 - sp.b * 0.6)) * sp.s;
      dummy.position.set(sp.x, sp.y, sp.side * 0.008);
      if (depoKind === 'Ag') { dummy.rotation.set(sp.side * Math.PI / 2 * (0.6 + 0.3 * sp.b), 0, sp.a); dummy.scale.setScalar(Math.max(1e-4, g * 1.3)); }
      else { dummy.rotation.set(0, 0, 0); dummy.scale.set(Math.max(1e-4, g * 1.4), Math.max(1e-4, g * 1.4), Math.max(1e-4, g * 0.8)); }
      dummy.updateMatrix(); depo.setMatrixAt(k, dummy.matrix);
    });
    depo.instanceMatrix.needsUpdate = true;
  }
  // magnified view
  const zoom = new THREE.Group(); zoom.position.set(PX, PY, 0); scene.add(zoom);
  const frameM = new THREE.LineBasicMaterial({ color: 0x8a8f96, transparent: true, opacity: 0.6 });
  zoom.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.86, 0.68, 0.3)), frameM));
  const waterM = new THREE.MeshStandardMaterial({ color: SOLC.Cu, transparent: true, opacity: 0.12, depthWrite: false });
  const water = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.3), waterM); water.position.x = 0.15; zoom.add(water);
  const linkM = new THREE.LineDashedMaterial({ color: 0x8a8f96, dashSize: 0.03, gapSize: 0.02, transparent: true, opacity: 0.7 });
  const linkG = new THREE.BufferGeometry(); const link = new THREE.LineSegments(linkG, linkM); scene.add(link);
  const ball = new THREE.SphereGeometry(1, 20, 14);
  const latM = new THREE.MeshStandardMaterial({ color: COL.Fe, metalness: 0.5, roughness: 0.4 });
  const LAT = [];
  for (const x of [-0.37, -0.29, -0.21]) for (let j = -3; j <= 3; j++) for (const z of [-0.08, 0, 0.08]) LAT.push(V(x, j * 0.08, z));
  const LEAVE = V(-0.21, 0, 0.08); // surface atom that will leave
  const lattice = new THREE.InstancedMesh(ball, latM, LAT.length); zoom.add(lattice);
  const mkM = c => new THREE.MeshStandardMaterial({ color: c, metalness: 0.3, roughness: 0.45 });
  const leaver = new THREE.Mesh(ball, mkM(COL.Fe)); zoom.add(leaver);
  const ions = [0, 1].map(() => { const m = new THREE.Mesh(ball, mkM(COL.Cu)); zoom.add(m); return m; });
  const bgIons = [V(0.3, 0.2, -0.08), V(0.08, -0.24, -0.06), V(0.34, -0.17, 0.02), V(0.2, 0.27, 0.1)].map(p => { const m = new THREE.Mesh(ball, mkM(COL.Cu)); m.position.copy(p); m.scale.setScalar(R_ION); zoom.add(m); return m; });
  const eM = new THREE.MeshStandardMaterial({ color: 0xffd21a, emissive: 0xffb000, emissiveIntensity: 0.6 });
  const elecs = [0, 1].map(() => { const m = new THREE.Mesh(ball, eM); m.scale.setScalar(0.022); zoom.add(m); return m; });
  const START = [V(0.24, 0.12, 0.08), V(0.28, -0.14, 0.08)], NEAR = [V(-0.09, 0.07, 0.08), V(-0.09, -0.09, 0.08)];
  const SITE = [V(-0.13, 0.08, 0.08), V(-0.13, -0.08, 0.08)], OUT = V(0.12, 0.02, 0.04);
  const labBeaker = bench.label(V(BX, 0.06, 0.34), { offset: V(0, 0, 0) });
  const labStrip = bench.label(V(BX, 1.2, 0), { offset: V(0, 0, 0) });
  const labZoom = bench.label(V(PX, PY + 0.44, 0), { offset: V(0, 0, 0) });
  const labL = bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0) });
  const labI = [0, 1].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0) }));
  const labE = bench.label(V(0, 0, 0), { offset: V(0, -0.06, 0) });
  const cSol = new THREE.Color(), cTmp = new THREE.Color();
  function sync() {
    const st = flat.state, m = st.metal, i = st.ion, same = m === i, rx = reacts(m, i);
    const p = st.busy ? st.p : st.done ? 1 : 0;
    const r = rx ? ratio(m, i) : { nm: 1, ni: 1, ne: 0 };
    // beaker
    labBeaker.text = T(STR.beaker).replace('{s}', SALT[i]);
    labStrip.text = cap(T(NAME[m]));
    const down = st.busy ? seg(p, 0, 0.2) : st.done ? 1 : 0;
    const bot = (LIQ + 0.05) * (1 - down) + 0.06 * down;
    strip.position.set(BX, bot + SH / 2, 0); labStrip.retarget(V(BX, bot + SH + 0.05, 0));
    stripM.color.setHex(COL[m]);
    const g = rx ? seg(p, 0.2, 1) : 0;
    setDepo(i); depoM.color.setHex(COL[i]); depo.visible = g > 0.001; if (depo.visible) growDepo(g);
    cSol.setHex(SOLC[i]);
    if (rx) cSol.lerp(cTmp.setHex(SOLC[m]), 0.3 * g);
    liqM.color.copy(cSol); liqM.opacity = i === 'Cu' ? 0.62 - 0.14 * g : 0.32;
    // link lines from the strip surface to the zoom frame
    const sy = bot + 0.22, sx = BX + SW / 2;
    linkG.setFromPoints([V(sx, sy + 0.04, 0.01), V(PX - 0.43, PY + 0.34, 0.15), V(sx, sy - 0.04, 0.01), V(PX - 0.43, PY - 0.34, 0.15)]);
    link.computeLineDistances(); link.visible = down > 0.99;
    // magnified surface
    labZoom.text = T(STR.zoom);
    latM.color.setHex(COL[m]);
    waterM.color.setHex(SOLC[i]);
    LAT.forEach((q, k) => { dummy.position.copy(q); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(q.equals(LEAVE) ? 1e-4 : R_AT); dummy.updateMatrix(); lattice.setMatrixAt(k, dummy.matrix); });
    lattice.instanceMatrix.needsUpdate = true;
    bgIons.forEach(b => { b.material.color.setHex(ICOL[i]); b.visible = !same; });
    const zp = same ? 0 : seg(p, 0.2, 1); // particle timeline 0…1 inside the dip
    const a1 = seg(zp, 0, 0.3), a2 = seg(zp, 0.3, 0.62), a3 = seg(zp, 0.62, 1);
    // leaving atom
    if (rx) {
      leaver.position.copy(LEAVE).lerp(OUT, a3);
      leaver.material.color.setHex(COL[m]).lerp(cTmp.setHex(ICOL[m]), a3);
      leaver.scale.setScalar(R_AT + (R_ION - R_AT) * a3);
    } else { leaver.position.copy(LEAVE); leaver.scale.setScalar(R_AT); leaver.material.color.setHex(COL[m]); }
    labL.retarget(zoom.localToWorld(leaver.position.clone()));
    labL.text = rx && a3 > 0.5 ? ION[m] : m;
    // incoming ions
    ions.forEach((o, k) => {
      const on = !same && k < (rx ? r.ni : 1);
      o.visible = on; labI[k].show(on);
      if (!on) return;
      o.material.color.setHex(ICOL[i]);
      if (rx) {
        o.material.color.lerp(cTmp.setHex(COL[i]), a3);
        o.position.copy(START[k]).lerp(NEAR[k], a1).lerp(SITE[k], a3);
        o.scale.setScalar(R_ION + (R_AT - R_ION) * a3);
        labI[k].text = a3 > 0.5 ? i : ION[i];
      } else {
        const back = Math.sin(Math.PI * zp);
        o.position.copy(START[k]).lerp(NEAR[k], back);
        o.scale.setScalar(R_ION); labI[k].text = ION[i];
      }
      labI[k].retarget(zoom.localToWorld(o.position.clone()));
    });
    // electrons: travel from the leaving atom to the ion(s) during a2
    const eOn = rx && a2 > 0 && a2 < 1;
    elecs.forEach((e, k) => {
      e.visible = eOn && k < r.ne;
      if (!e.visible) return;
      const tgt = r.ni > 1 ? NEAR[k] : NEAR[0];
      const off = r.ni > 1 ? 0 : (k - 0.5) * 0.04;
      e.position.copy(LEAVE).lerp(tgt, a2); e.position.y += off; e.position.z += 0.05;
    });
    labE.show(eOn); if (eOn) { labE.text = r.ne + ' e⁻'; labE.retarget(zoom.localToWorld(elecs[0].position.clone())); }
    labL.show(!same);
  }
  bench.onFrame(() => { if (flat.state.busy) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.redox3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
