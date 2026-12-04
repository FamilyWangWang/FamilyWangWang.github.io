/* Atombau und Bindung – Elementarzellen / 晶胞 / unit cells (ES module).
   Cubic unit cells: sc (simple cubic, Po), bcc (body-centred, Fe Na W), fcc (face-centred = cubic close packing,
   Cu Al Ag Au), NaCl (rock salt) and CsCl. Spheres touch as in the real structure (sc along the edge, bcc along the
   body diagonal, fcc along the face diagonal; ionic radii Na⁺ 102, Cs⁺ 167, Cl⁻ 181 pm with a = 564 / 412 pm).
   view 'lattice': 2 × 2 × 2 cells with full spheres; 'cell': one cell, spheres cut off at the cell faces
   (clipping planes) so only the part inside the cell is seen. 'parts' colours the cut spheres by position
   (corner ⅛ red, edge ¼ orange, face ½ blue, centre 1 green). 'nb' (lattice view) marks one particle in the middle
   and its nearest neighbours. Counting table, coordination number and space filling in the schematic.
   apply(cfg) keys: type, view, parts, nb, hideCount (hide the sums), reset, locked (any of 'type', 'view', 'parts', 'nb')
   seen: 'type:<t>', 'parts:<t>' (cell view with parts), 'nb:<t>:<k>'
   Registers window.Sims.ucell3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const TYPES = ['sc', 'bcc', 'fcc', 'nacl', 'cscl'];
const STR = {
  type: L3('Gittertyp', '晶格类型', 'Lattice type'),
  sc: L3('kubisch-primitiv', '简单立方', 'simple cubic'),
  bcc: L3('kubisch-raumzentriert', '体心立方', 'body-centred cubic'),
  fcc: L3('kubisch-flächenzentriert', '面心立方', 'face-centred cubic'),
  nacl: L3('NaCl-Typ', 'NaCl 型', 'NaCl type'),
  cscl: L3('CsCl-Typ', 'CsCl 型', 'CsCl type'),
  view: L3('Darstellung', '显示方式', 'View'),
  lattice: L3('Gitter (2 × 2 × 2)', '晶格（2 × 2 × 2）', 'lattice (2 × 2 × 2)'),
  cell: L3('eine Elementarzelle', '一个晶胞', 'one unit cell'),
  parts: L3('Anteile färben', '按位置着色', 'Colour the parts'),
  nb: L3('Nachbarn zeigen', '显示相邻粒子', 'Show neighbours'),
  corner: L3('Ecken', '顶点', 'corners'), edge: L3('Kanten', '棱', 'edges'), face: L3('Flächen', '面', 'faces'), body: L3('Mitte', '体心', 'centre'),
  sum: L3('Summe', '合计', 'total'),
  kz: L3('Koordinationszahl', '配位数', 'coordination number'),
  fill: L3('Raumerfüllung', '空间利用率', 'space filling'),
  per: L3('pro Elementarzelle', '每个晶胞', 'per unit cell'),
  ex: { sc: L3('Beispiel: Polonium', '例：钋', 'example: polonium'), bcc: L3('Beispiele: Eisen, Natrium, Wolfram', '例：铁、钠、钨', 'examples: iron, sodium, tungsten'), fcc: L3('Beispiele: Kupfer, Aluminium, Silber, Gold', '例：铜、铝、银、金', 'examples: copper, aluminium, silver, gold'), nacl: L3('Natriumchlorid, auch MgO, KCl', '氯化钠，还有 MgO、KCl', 'sodium chloride, also MgO, KCl'), cscl: L3('Caesiumchlorid', '氯化铯', 'caesium chloride') },
  roNb: L3(' · markiertes Teilchen: {k} nächste Nachbarn', '· 标出的粒子：{k} 个最近的相邻粒子', ' · marked particle: {k} nearest neighbours'),
  viewM: L3('Ziehen: drehen · Kugeln berühren sich wie im echten Kristall', '拖动：旋转 · 球与球的接触方式和真实晶体中一样', 'Drag: rotate · the spheres touch as in the real crystal'),
  viewP: L3('Ziehen: drehen · rot Ecke ⅛, orange Kante ¼, blau Fläche ½, grün Mitte 1', '拖动：旋转 · 红色顶点 ⅛，橙色棱 ¼，蓝色面 ½，绿色体心 1', 'Drag: rotate · red corner ⅛, orange edge ¼, blue face ½, green centre 1'),
  viewI: L3('Ziehen: drehen · grün Cl⁻, violett Na⁺, blau Cs⁺', '拖动：旋转 · 绿色 Cl⁻，紫色 Na⁺，蓝色 Cs⁺', 'Drag: rotate · green Cl⁻, violet Na⁺, blue Cs⁺'),
  schem: L3('Abzählen', '计数', 'Counting')
};
// particles in one cell: [species, kind, fractional position]; kinds c(orner) e(dge) f(ace) b(ody)
const CORN = [], EDGE = [], FACE = [];
for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) CORN.push([x, y, z]);
for (const a of [0, 1]) for (const b of [0, 1]) { EDGE.push([0.5, a, b], [a, 0.5, b], [a, b, 0.5]); }
for (const a of [0, 1]) FACE.push([a, 0.5, 0.5], [0.5, a, 0.5], [0.5, 0.5, a]);
const BODY = [[0.5, 0.5, 0.5]];
const R = { sc: { M: 0.5 }, bcc: { M: Math.sqrt(3) / 4 }, fcc: { M: Math.sqrt(2) / 4 }, nacl: { Cl: 181 / 564, Na: 102 / 564 }, cscl: { Cl: 181 / 412, Cs: 167 / 412 } };
export const SITES = {
  sc: [['M', CORN]], bcc: [['M', CORN], ['M', BODY]], fcc: [['M', CORN], ['M', FACE]],
  nacl: [['Cl', CORN], ['Cl', FACE], ['Na', EDGE], ['Na', BODY]], cscl: [['Cl', CORN], ['Cs', BODY]]
};
const KIND = { 8: 'c', 12: 'e', 6: 'f', 1: 'b' };
const SHARE = { c: 1 / 8, e: 1 / 4, f: 1 / 2, b: 1 };
const FRAC = { c: '⅛', e: '¼', f: '½', b: '1' };
export const KZ = { sc: 6, bcc: 8, fcc: 12, nacl: 6, cscl: 8 };
export const FILL = { sc: 52, bcc: 68, fcc: 74 };
/** particles per cell by species, e.g. { M: 4 } or { Cl: 4, Na: 4 } */
export function perCell(t) { const o = {}; SITES[t].forEach(([sp, list]) => { o[sp] = (o[sp] || 0) + list.length * SHARE[KIND[list.length]]; }); return o; }
const SPN = { M: L3('Atome', '原子', 'atoms'), Na: 'Na⁺', Cl: 'Cl⁻', Cs: 'Cs⁺' };

function makeFlat(init) {
  const st = Object.assign({ type: 'sc', view: 'lattice', parts: false, nb: false, hideCount: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.type = Controls.segmented({ label: () => T(STR.type), value: st.type, options: TYPES.map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('type')) { ctl.type.set(st.type); return; } st.type = v; update(); } });
    ctl.type.el.classList.add('ctl-wrap');
    ctl.view = Controls.segmented({ label: () => T(STR.view), value: st.view, options: ['lattice', 'cell'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('view')) { ctl.view.set(st.view); return; } st.view = v; update(); } });
    ctl.parts = Controls.toggle({ label: () => T(STR.parts), value: st.parts, onChange: v => { if (locked('parts')) { ctl.parts.set(st.parts); return; } st.parts = v; update(); } });
    ctl.nb = Controls.toggle({ label: () => T(STR.nb), value: st.nb, onChange: v => { if (locked('nb')) { ctl.nb.set(st.nb); return; } st.nb = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.type.el, ctl.view.el, ctl.parts.el, ctl.nb.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), t = st.type, hide = st.hideCount;
    const COLK = { c: '#c4302a', e: '#d0802a', f: '#2f6fae', b: '#2e8a4a' };
    let y = 22;
    s.txt(12, y, T(STR[t]), 14, 'start', 'var(--text)', 700); y += 26;
    const groups = {};
    SITES[t].forEach(([sp, list]) => { (groups[sp] = groups[sp] || []).push(list); });
    for (const sp in groups) {
      const parts = groups[sp].map(list => { const k = KIND[list.length]; return { k, n: list.length }; });
      let x = 12;
      s.txt(x, y, (typeof SPN[sp] === 'string' ? SPN[sp] : T(SPN[sp])) + ':', 13, 'start', 'var(--text)', 700); x += sp === 'M' ? 70 : 42;
      parts.forEach((p, i) => {
        const str = `${p.n} × ${FRAC[p.k]}`;
        s.txt(x, y, (i ? '+ ' : '') + str, 13, 'start', COLK[p.k], 700); x += str.length * 7.6 + (i ? 16 : 9);
      });
      const tot = parts.reduce((a, p) => a + p.n * SHARE[p.k], 0);
      s.txt(x, y, '= ' + (hide ? '?' : String(tot)), 13, 'start', 'var(--text)', 700);
      y += 24;
    }
    // legend of the parts
    const kinds = [...new Set(SITES[t].map(([, l]) => KIND[l.length]))];
    let lx = 12;
    kinds.forEach(k => { s.el('circle', { cx: lx + 5, cy: y - 4, r: 5, style: `fill:${COLK[k]}` }); s.txt(lx + 14, y, `${T(STR[{ c: 'corner', e: 'edge', f: 'face', b: 'body' }[k]])} ${FRAC[k]}`, 10, 'start', 'var(--muted)', 600); lx += 82; });
    y += 28;
    s.txt(12, y, `${T(STR.kz)}: ${hide ? '?' : KZ[t]}`, 12, 'start', 'var(--text)', 700);
    if (FILL[t]) s.txt(190, y, `${T(STR.fill)}: ${hide ? '?' : FILL[t] + ' %'}`, 12, 'start', 'var(--text)', 700);
    y += 24;
    s.txt(12, y, T(STR.ex[t]), 11, 'start', 'var(--muted)', 600);
  }
  function update() {
    ctl.type.set(st.type); ctl.type.disable(locked('type'));
    ctl.view.set(st.view); ctl.view.disable(locked('view'));
    ctl.parts.set(st.parts); ctl.parts.disable(locked('parts') || st.view !== 'cell');
    ctl.nb.set(st.nb); ctl.nb.disable(locked('nb') || st.view !== 'lattice');
    see('type:' + st.type);
    if (st.view === 'cell' && st.parts) see('parts:' + st.type);
    const pc = perCell(st.type);
    let ro = T(STR[st.type]) + ' · ' + Object.entries(pc).map(([sp, n]) => `${st.hideCount ? '?' : n} ${typeof SPN[sp] === 'string' ? SPN[sp] : T(SPN[sp])}`).join(' + ') + ' ' + T(STR.per);
    if (st.nb && st.view === 'lattice') { const k = neighbourCount(st.type); see(`nb:${st.type}:${k}`); ro += T(STR.roNb).replace('{k}', k); }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['type', 'view', 'parts', 'nb', 'hideCount']) if (k in cfg) st[k] = cfg[k];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['type', 'view', 'parts', 'nb'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- lattice helpers ---------- */
/** all particles of an n × n × n block of cells, fractional coordinates, without duplicates */
export function block(t, n) {
  const out = [], key = new Set();
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++)
    SITES[t].forEach(([sp, list]) => list.forEach(([x, y, z]) => {
      const p = [x + i, y + j, z + k], s = p.join(',');
      if (!key.has(s)) { key.add(s); out.push({ sp, p }); }
    }));
  return out;
}
function nearest(t) {
  const pts = block(t, 2), c = pts.find(q => q.p.every(v => v === 1));
  const d = pts.filter(q => q !== c).map(q => Math.hypot(q.p[0] - 1, q.p[1] - 1, q.p[2] - 1));
  const dmin = Math.min(...d);
  return { pts, c, nb: pts.filter(q => q !== c && Math.hypot(q.p[0] - 1, q.p[1] - 1, q.p[2] - 1) < dmin * 1.01) };
}
export const neighbourCount = t => nearest(t).nb.length;

/* ---------- 3D ---------- */
const A = 0.42, CY = 0.66;   // lowest lattice sphere (centre CY-A, radius ≤ A/2) stays above the table
const COLS = { M: 0x9fa9b4, Na: 0x8a5cd0, Cl: 0x3f9a55, Cs: 0x4f7ac8 };
const COLK = { c: 0xc4302a, e: 0xd0802a, f: 0x2f6fae, b: 0x2e8a4a };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(1.45, 1.75, 2.45), target: V(0, CY - 0.04, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.6 });
  const { scene, renderer } = bench;
  renderer.localClippingEnabled = true;
  const root = new THREE.Group(); scene.add(root);
  const ball = new THREE.SphereGeometry(1, 32, 22);
  const mats = {};
  const mat = (c, clip) => { const k = c + '|' + clip; if (!mats[k]) mats[k] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.15, side: clip ? THREE.DoubleSide : THREE.FrontSide }); return mats[k]; };
  const hiM = new THREE.MeshStandardMaterial({ color: 0xf2c230, emissive: 0x7a5a00, emissiveIntensity: 0.5, roughness: 0.3 });
  const cM = new THREE.MeshStandardMaterial({ color: 0xc4302a, emissive: 0x5a1010, emissiveIntensity: 0.4, roughness: 0.3 });
  const fadeM = {}; const fade = c => fadeM[c] || (fadeM[c] = new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.12, depthWrite: false }));
  const lineM = new THREE.LineBasicMaterial({ color: 0x333a44 });
  let key = '';
  function sync() {
    const st = flat.state, t = st.type, cellV = st.view === 'cell';
    const k = [t, st.view, st.parts, st.nb].join('|');
    if (k === key) return; key = k;
    root.clear();
    const n = cellV ? 1 : 2, a = cellV ? A * 2 : A, off = -n * a / 2;
    const P = p => V(off + p[0] * a, CY + off + p[1] * a, off + p[2] * a);
    // cell outlines
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let kk = 0; kk < n; kk++) {
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(a, a, a)), lineM);
      e.position.copy(P([i + 0.5, j + 0.5, kk + 0.5])); root.add(e);
    }
    const lo = P([0, 0, 0]), hi = P([n, n, n]), eps = 1e-4;
    const planes = cellV ? [
      new THREE.Plane(V(1, 0, 0), -lo.x + eps), new THREE.Plane(V(-1, 0, 0), hi.x + eps),
      new THREE.Plane(V(0, 1, 0), -lo.y + eps), new THREE.Plane(V(0, -1, 0), hi.y + eps),
      new THREE.Plane(V(0, 0, 1), -lo.z + eps), new THREE.Plane(V(0, 0, -1), hi.z + eps)] : null;
    const nbInfo = !cellV && st.nb ? nearest(t) : null;
    const pts = block(t, n);
    pts.forEach(q => {
      const r = R[t][q.sp] * a;
      let m;
      if (cellV) {
        const onB = q.p.filter(v => v === 0 || v === 1).length, kind = ['b', 'f', 'e', 'c'][onB];
        m = new THREE.Mesh(ball, st.parts ? mat(COLK[kind], true).clone() : mat(COLS[q.sp], true).clone());
        m.material.clippingPlanes = planes;
      } else if (nbInfo) {
        m = new THREE.Mesh(ball, q === nbInfo.c ? cM : nbInfo.nb.includes(q) ? hiM : fade(COLS[q.sp]));
      } else m = new THREE.Mesh(ball, mat(COLS[q.sp], false));
      m.scale.setScalar(r * 0.995); m.position.copy(P(q.p)); root.add(m);
    });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ucell3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, s => s.view === 'cell' && s.parts ? STR.viewP : s.type === 'nacl' || s.type === 'cscl' ? STR.viewI : STR.viewM);
