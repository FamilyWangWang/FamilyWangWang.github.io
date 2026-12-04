/* Organische Chemie – Chiralität / 手性 / chirality (ES module).
   A tetrahedral C atom with four substituents (up, back, front-right, front-left) left of a mirror, its mirror image
   (x → −x) on the right. The mirror image can be turned about the vertical axis (turn) and tilted about the
   horizontal x axis (tilt), both in 30° steps, and laid over the original (overlay). It coincides with the original
   if every atom meets an atom of the same element (distance < 0.3 Å).
     CHBrClF: four different substituents → chiral, no rotation works.
     CH2BrCl: two H → mirror symmetric; the mirror image coincides after turning by 120° or 240°.
     lactic acid CH3–CH(OH)–COOH: the original is L-(S)-lactic acid (from muscles), the mirror image D-(R).
   CIP sense from the triple product of the three highest-priority directions a, b, c: (a × b) · c > 0 → S.
   apply(cfg) keys: mol ('bcf' | 'ch2' | 'milch'), turn, tilt (deg), overlay (bool), hide (no match verdict and no
                    stereocentre line), reset (clears seen), locked (any of 'mol', 'turn', 'tilt', 'overlay')
   seen: 'mol:<m>', 'ov:<m>', 'try:<m>:<turn>,<tilt>' (orientations tried while overlaid), 'match:<m>'
   Registers window.Sims.chiral3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel, ELEM } from '../../shared/molecules.js';
import { V, grow } from './orgkit.js';

ELEM.Br = ELEM.Br || { color: 0x8a4a22, r: 0.57 };
ELEM.F = ELEM.F || { color: 0xc9e26a, r: 0.36 };
const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  mol: L3('Molekül', '分子', 'Molecule'),
  bcf: L3('CHBrClF', 'CHBrClF', 'CHBrClF'),
  ch2: L3('CH₂BrCl', 'CH₂BrCl', 'CH₂BrCl'),
  milch: L3('Milchsäure', '乳酸', 'lactic acid'),
  turn: L3('Spiegelbild drehen (senkrechte Achse)', '旋转镜像（竖直轴）', 'Turn the mirror image (vertical axis)'),
  tilt: L3('Spiegelbild kippen (waagerechte Achse)', '翻转镜像（水平轴）', 'Tilt the mirror image (horizontal axis)'),
  overlay: L3('Spiegelbild über das Original legen', '把镜像叠放到原分子上', 'Lay the mirror image over the original'),
  roOff: L3('Drehung {t}°, Kippung {k}° · Lege das Spiegelbild über das Original, um zu vergleichen.', '旋转 {t}°，翻转 {k}° · 把镜像叠放到原分子上进行比较。', 'Turn {t}°, tilt {k}° · Lay the mirror image over the original to compare.'),
  roOn: L3('Drehung {t}°, Kippung {k}° · {v}', '旋转 {t}°，翻转 {k}° · {v}', 'turn {t}°, tilt {k}° · {v}'),
  yes: L3('deckungsgleich: Alle Atome liegen aufeinander!', '完全重合：所有原子都重叠在一起！', 'superimposable: all atoms coincide!'),
  no: L3('nicht deckungsgleich', '不能重合', 'not superimposable'),
  hid: L3('Passt es?', '能重合吗？', 'Does it fit?'),
  orig: L3('Original', '原分子', 'original'),
  mirr: L3('Spiegelbild', '镜像', 'mirror image'),
  subs: L3('Substituenten am C-Atom', 'C 原子上的取代基', 'Substituents on the C atom'),
  four: L3('vier verschiedene → Stereozentrum', '四个各不相同 → 手性中心', 'four different → stereocentre'),
  two: L3('zwei gleiche (H, H) → kein Stereozentrum', '有两个相同（H、H）→ 不是手性中心', 'two the same (H, H) → no stereocentre'),
  fis: L3('Fischer-Projektion', '费歇尔投影式', 'Fischer projection'),
  view: L3('Ziehen: drehen · grau C, weiß H, rot O, braun Br, grün Cl, gelbgrün F', '拖动：旋转 · 灰色 C，白色 H，红色 O，棕色 Br，绿色 Cl，黄绿色 F', 'Drag: rotate · grey C, white H, red O, brown Br, green Cl, yellow-green F'),
  schem: L3('Original und Spiegelbild', '原分子与镜像', 'Original and mirror image')
};
const LACT = { L: L3('L-Milchsäure', 'L-乳酸', 'L-lactic acid'), D: L3('D-Milchsäure', 'D-乳酸', 'D-lactic acid') };

/* ---------- molecules: root C, children [up, back, front-right, front-left] ---------- */
const H = k => ({ k, e: 'H' });
export function molOf(m) {
  const root = c => grow({ k: 'C', e: 'C', spin: Math.PI / 2, c });
  if (m === 'bcf') return root([{ k: 'Br', e: 'Br' }, H('H'), { k: 'Cl', e: 'Cl' }, { k: 'F', e: 'F' }]);
  if (m === 'ch2') return root([{ k: 'Br', e: 'Br' }, H('H1'), { k: 'Cl', e: 'Cl' }, H('H2')]);
  return root([
    { k: 'Cc', e: 'C', h: 2, c: [{ k: 'Oa', e: 'O', o: 2 }, { k: 'Ob', e: 'O', c: [H('Hb')] }] },
    H('H'),
    { k: 'O', e: 'O', c: [H('HO')] },
    { k: 'Cm', e: 'C', c: [H('m1'), H('m2'), H('m3')] }
  ]);
}
/** substituent keys in CIP order (highest first) – only for the chiral molecules */
const CIP = { bcf: ['Br', 'Cl', 'F'], milch: ['O', 'Cc', 'Cm'] };
export function cipSense(mol, m) {
  const k = CIP[m]; if (!k) return null;
  const c = mol.atoms[mol.keys.C][1], d = k.map(x => mol.atoms[mol.keys[x]][1].clone().sub(c));
  return d[0].clone().cross(d[1]).dot(d[2]) > 0 ? 'S' : 'R';
}
export const mirrorOf = mol => ({ atoms: mol.atoms.map(([e, p]) => [e, V(-p.x, p.y, p.z)]), bonds: mol.bonds, keys: mol.keys });
/** does the mirror image, turned (deg, about y) and then tilted (deg, about x), coincide with the original? */
export function matches(m, turn, tilt) {
  const mol = molOf(m), mir = mirrorOf(mol), eu = new THREE.Euler(tilt * Math.PI / 180, turn * Math.PI / 180, 0, 'XYZ');
  return mir.atoms.every(([e, p]) => { const q = p.clone().applyEuler(eu); return mol.atoms.some(([f, r]) => f === e && r.distanceTo(q) < 0.3); });
}

function makeFlat(init) {
  const st = Object.assign({ mol: 'bcf', turn: 0, tilt: 0, overlay: false, hide: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.mol = Controls.segmented({ label: () => T(STR.mol), value: st.mol, options: ['bcf', 'ch2', 'milch'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('mol')) { ctl.mol.set(st.mol); return; } st.mol = v; st.turn = 0; st.tilt = 0; update(); } });
    ['turn', 'tilt'].forEach(k => { ctl[k] = Controls.slider({ label: () => T(STR[k]), min: 0, max: 330, step: 30, value: st[k], format: v => v + '°', onChange: v => { if (locked(k)) return; st[k] = v; update(); } }); });
    ctl.overlay = Controls.toggle({ label: () => T(STR.overlay), value: st.overlay, onChange: v => { if (locked('overlay')) { ctl.overlay.set(st.overlay); return; } st.overlay = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mol.el, ctl.turn.el, ctl.tilt.el, ctl.overlay.el, readout);
  }
  function fischer(s, x, y, L, label) {
    // Fischer projection of lactic acid: COOH top, CH3 bottom, OH left (L) or right (D)
    const col = 'var(--text)', ln = (x1, y1, x2, y2) => s.el('line', { x1, y1, x2, y2, style: `stroke:${col};stroke-width:1.6` });
    ln(x, y - 22, x, y + 22); ln(x - 26, y, x + 26, y);
    s.txt(x, y - 27, 'COOH', 12, 'middle', col, 700);
    s.txt(x, y + 37, 'CH₃', 12, 'middle', col, 700);
    s.txt(x - 30, y + 4, L ? 'HO' : 'H', 12, 'end', L ? '#d8392c' : col, 700);
    s.txt(x + 30, y + 4, L ? 'H' : 'OH', 12, 'start', L ? col : '#d8392c', 700);
    s.txt(x, y + 58, label, 11, 'middle', 'var(--muted)', 600);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), s_milch = () => st.mol === 'milch';
    s.el('line', { x1: 170, y1: 18, x2: 170, y2: s_milch() ? 150 : 92, style: 'stroke:#7fa7c9;stroke-width:2;stroke-dasharray:5 4' });
    if (st.mol === 'milch') {
      const sense = cipSense(molOf('milch'), 'milch'); // original
      const origL = sense === 'S';
      s.txt(85, 22, T(STR.orig), 11, 'middle', 'var(--muted)', 700); s.txt(255, 22, T(STR.mirr), 11, 'middle', 'var(--muted)', 700);
      fischer(s, 85, 76, origL, T(LACT[origL ? 'L' : 'D']) + ' (' + sense + ')');
      fischer(s, 255, 76, !origL, T(LACT[origL ? 'D' : 'L']) + ' (' + (sense === 'S' ? 'R' : 'S') + ')');
      s.txt(170, 172, T(STR.fis), 10, 'middle', 'var(--muted)', 600);
      return;
    }
    s.txt(85, 30, T(STR.orig), 11, 'middle', 'var(--muted)', 700); s.txt(255, 30, T(STR.mirr), 11, 'middle', 'var(--muted)', 700);
    const subs = st.mol === 'bcf' ? ['Br', 'Cl', 'F', 'H'] : ['Br', 'Cl', 'H', 'H'];
    const colr = { Br: '#8a4a22', Cl: '#3fae4a', F: '#9bb53a', H: 'var(--muted)' };
    [85, 255].forEach(cx => subs.forEach((e, i) => {
      const x = cx - 54 + i * 36;
      s.el('circle', { cx: x, cy: 66, r: 14, style: `fill:none;stroke:${colr[e]};stroke-width:2` });
      s.txt(x, 71, e, 12, 'middle', colr[e], 700);
    }));
    s.txt(170, 112, T(STR.subs), 11, 'middle', 'var(--text)', 600);
    if (!st.hide) s.txt(170, 132, T(st.mol === 'bcf' ? STR.four : STR.two), 11.5, 'middle', st.mol === 'bcf' ? '#c4502f' : '#3f7d3a', 700);
  }
  function update() {
    see('mol:' + st.mol);
    const ok = matches(st.mol, st.turn, st.tilt);
    if (st.overlay) { see('ov:' + st.mol); see('try:' + st.mol + ':' + st.turn + ',' + st.tilt); if (ok) see('match:' + st.mol); }
    st.match = ok;
    ['mol', 'turn', 'tilt', 'overlay'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
    readout.textContent = !st.overlay ? T(STR.roOff).replace('{t}', st.turn).replace('{k}', st.tilt)
      : T(STR.roOn).replace('{t}', st.turn).replace('{k}', st.tilt).replace('{v}', st.hide ? T(STR.hid) : T(ok ? STR.yes : STR.no));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mol', 'turn', 'tilt', 'overlay', 'hide'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['mol', 'turn', 'tilt', 'overlay'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.46, SC = 0.2, DX = 0.62;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.75, 1.3, 2.4), target: V(0, CY, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const left = new THREE.Group(); left.position.set(-DX, CY, 0); scene.add(left);
  const right = new THREE.Group(); scene.add(right);
  const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.95, 1.1), new THREE.MeshStandardMaterial({ color: 0xa9cbe6, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.3, depthWrite: false }));
  mirror.position.set(0, 0.5, -0.05); scene.add(mirror);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 1.12), new THREE.MeshStandardMaterial({ color: 0x6d5a44 })); frame.position.set(0, 0.03, -0.05); scene.add(frame);
  const labO = bench.label(V(-DX, CY + 0.5, 0), { offset: V(0, 0, 0) }), labM = bench.label(V(DX, CY + 0.5, 0), { offset: V(0, 0, 0) });
  const ghost = new Map();
  const ghostOf = m => { if (!ghost.has(m)) { const g = m.clone(); g.transparent = true; g.opacity = 0.45; g.depthWrite = false; ghost.set(m, g); } return ghost.get(m); };
  let key = '';
  function sync() {
    const st = flat.state;
    labO.text = T(STR.orig); labM.text = T(STR.mirr); labM.show(!st.overlay);
    const k2 = [st.mol, st.turn, st.tilt, st.overlay].join('|');
    if (k2 === key) return; key = k2;
    left.clear(); right.clear();
    const mol = molOf(st.mol), mir = mirrorOf(mol);
    const toArr = m => ({ atoms: m.atoms.map(([e, p]) => [e, p.x, p.y, p.z]), bonds: m.bonds });
    left.add(buildModel(toArr(mol), SC).group);
    const g = buildModel(toArr(mir), SC).group;
    right.add(g);
    right.position.set(st.overlay ? -DX : DX, CY, 0);
    right.rotation.set(st.tilt * Math.PI / 180, st.turn * Math.PI / 180, 0, 'XYZ');
    if (st.overlay) g.traverse(o => { if (o.isMesh) { o.material = ghostOf(o.material); o.castShadow = false; } });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.chiral3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
