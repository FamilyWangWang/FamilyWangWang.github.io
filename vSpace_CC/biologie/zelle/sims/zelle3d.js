/* Cut-open cells – lesson L-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys: zelle 'mund'|'zwiebel'|'pest' (cheek cell, onion skin, waterweed leaf) · teil '' or a part key; hide
   seen: '<zelle>:<teil>'.  2D view: field of a light microscope at 400× (diameter 450 µm).
   Colours are chosen for the model. Registers window.Sims.zelle3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';

export const TEILE = {
  kern: [L3('Zellkern', '细胞核', 'nucleus'), L3('enthält die Erbinformation und steuert die Zelle', '含有遗传信息，控制细胞', 'holds the genetic information and controls the cell'), 0x7a4fa3],
  membran: [L3('Zellmembran', '细胞膜', 'cell membrane'), L3('dünne Haut um das Zellplasma, lässt nur bestimmte Stoffe durch', '包住细胞质的薄膜，只让某些物质通过', 'thin skin around the cytoplasm, lets only certain substances through'), 0xe08a3c],
  plasma: [L3('Zellplasma', '细胞质', 'cytoplasm'), L3('füllt die Zelle, hier laufen viele Stoffwechselvorgänge ab', '充满细胞，许多代谢过程在这里进行', 'fills the cell, many processes of metabolism take place here'), 0xe9d9a8],
  mito: [L3('Mitochondrien', '线粒体', 'mitochondria'), L3('setzen mit Sauerstoff Energie aus Nährstoffen frei', '利用氧气释放营养物质中的能量', 'use oxygen to release energy from nutrients'), 0xc44832],
  vak: [L3('große Vakuole', '大液泡', 'large vacuole'), L3('Saftraum mit Wasser und gelösten Stoffen, hält die Zelle prall', '装着水和溶解物质的空间，使细胞饱满', 'sap space with water and dissolved substances, keeps the cell firm'), 0x5aa0cf],
  wand: [L3('Zellwand', '细胞壁', 'cell wall'), L3('feste Hülle aus Cellulose, gibt der Zelle Halt', '由纤维素构成的坚固外壳，支撑细胞', 'firm case of cellulose, supports the cell'), 0x9a8f5a],
  chloro: [L3('Chloroplasten', '叶绿体', 'chloroplasts'), L3('bauen mit Licht Traubenzucker auf (Fotosynthese)', '利用光合成葡萄糖（光合作用）', 'use light to build glucose (photosynthesis)'), 0x2f9a3f]
};
const HAT = { mund: ['kern', 'membran', 'plasma', 'mito'], zwiebel: ['kern', 'membran', 'plasma', 'mito', 'vak', 'wand'], pest: ['kern', 'membran', 'plasma', 'mito', 'vak', 'wand', 'chloro'] };
const NAME = { mund: L3('Zelle der Mundschleimhaut (Mensch)', '口腔黏膜细胞（人）', 'cheek cell (human)'), zwiebel: L3('Zelle der Zwiebelhaut', '洋葱表皮细胞', 'onion skin cell'), pest: L3('Zelle im Blatt der Wasserpest', '水蕴草叶细胞', 'waterweed leaf cell') };
const GR = { mund: L3('etwa 60 µm breit', '宽约 60 µm', 'about 60 µm wide'), zwiebel: L3('etwa 250 µm lang', '长约 250 µm', 'about 250 µm long'), pest: L3('etwa 100 µm lang', '长约 100 µm', 'about 100 µm long') };
const VIS = { kern: 1, wand: 1, chloro: 1, plasma: 1, vak: 2, membran: 0, mito: 0 };
const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

function mikro(s, g) {
  const cx = 90, cy = 90, R = 82, mm = 2 * R / 450, r = rnd(77); // px per µm
  const id = 'fv';
  const c = g.s.el('clipPath', { id }), ci = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); ci.setAttribute('cx', cx); ci.setAttribute('cy', cy); ci.setAttribute('r', R); c.append(ci);
  g.s.el('circle', { cx, cy, r: R, style: 'fill:#f3f1e6' });
  const on = k => s.teil === k, put = (tag, a) => g.s.el(tag, Object.assign({ 'clip-path': 'url(#fv)' }, a));
  if (s.zelle === 'mund') {
    [[60, 62], [104, 48], [134, 84], [88, 96], [52, 118], [112, 132], [84, 146]].forEach(([x, y], i) => {
      const n = 9, w = 60 * mm / 2, p = []; for (let j = 0; j < n; j++) { const a = j / n * 6.283 + i, q = w * (0.82 + 0.3 * r()); p.push([(x + q * Math.cos(a)).toFixed(1), (y + q * 0.9 * Math.sin(a)).toFixed(1)].join(',')); }
      put('polygon', { points: p.join(' '), style: `fill:${on('plasma') ? '#e9c65a' : '#cfdcea'};stroke:#7f93a8;stroke-width:.8` });
      put('circle', { cx: x, cy: y, r: 10 * mm / 2 + 0.4, style: `fill:${on('kern') ? '#d0342c' : '#40508f'}` });
    });
  } else {
    const L = (s.zelle === 'zwiebel' ? 250 : 100) * mm, H = (s.zelle === 'zwiebel' ? 60 : 32) * mm;
    for (let row = -9, y = cy - 9 * H; y < cy + R; row++, y += H) for (let x = cx - R - L * (row & 1 ? 0.5 : 0.85); x < cx + R; x += L) {
      put('rect', { x, y, width: L, height: H, style: `fill:${on('plasma') || on('vak') ? '#e8efdc' : '#eef0e2'};stroke:${on('wand') ? '#d0342c' : '#8b8f63'};stroke-width:${on('wand') ? 2 : 1.3}` });
      if (s.zelle === 'pest') for (let j = 0; j < 16; j++) { const u = r(), e = r() < 0.5; put('circle', { cx: x + 2 + u * (L - 4), cy: y + (e ? 2.6 : H - 2.6) + (r() - 0.5) * 1.6, r: 1.15, style: `fill:${on('chloro') ? '#0c6b1f' : '#4ca64f'}` }); }
      put('ellipse', { cx: x + L * (0.25 + 0.5 * r()), cy: y + (s.zelle === 'pest' ? H * 0.72 : 5), rx: 12 * mm / 2 + 0.6, ry: 9 * mm / 2 + 0.4, style: `fill:${on('kern') ? '#d0342c' : '#9a8f7a'}` });
    }
  }
  g.s.el('circle', { cx, cy, r: R, style: 'fill:none;stroke:var(--text);stroke-width:2' });
  const X = 186, z = (y, t, size = 9, col = 'var(--text)', w = 500) => g.tx(X, y, t, size, 'start', col, w);
  z(26, T(L3('Lichtmikroskop, 400×', '光学显微镜，400×', 'light microscope, 400×')), 10, 'var(--text)', 700);
  g.line(X, 42, X + 100 * mm, 42, 'stroke:var(--text);stroke-width:2'); z(54, '100 µm', 8.5, 'var(--muted)');
  if (s.teil && !s.hide) {
    const has = HAT[s.zelle].includes(s.teil); z(82, T(TEILE[s.teil][0]), 10.5, COL.red, 700);
    z(97, T(!has ? L3('kommt hier nicht vor', '这里没有', 'not present here') : [L3('hier nicht zu erkennen', '这里看不出来', 'cannot be made out here'), L3('zu erkennen', '可以看到', 'can be seen'), L3('nur als heller Raum', '只见明亮的空间', 'only as a bright space')][VIS[s.teil]]), 9);
  }
}

function build(s, k) {
  const sel = s.hide ? '' : s.teil, has = HAT[s.zelle], m = (key, o = {}) => {
    const c = new THREE.Color(TEILE[key][2]), off = sel && sel !== key && has.includes(sel); if (off) c.lerp(new THREE.Color(0xcfcabd), 0.72);
    const q = k.mat(c, Object.assign({ roughness: 0.5 }, o)); if (sel === key) { q.emissive = new THREE.Color(TEILE[key][2]); q.emissiveIntensity = 0.35; if (q.transparent) q.opacity = Math.min(0.85, q.opacity + 0.3); } return q;
  };
  const r = rnd(4711), y0 = 0.06, mark = {};
  const kapsel = (mat, x, y, z, a, L = 0.035, R = 0.013) => { const o = k.add(new THREE.CapsuleGeometry(R, L, 4, 10), mat, x, y, z); o.rotation.set(Math.PI / 2, 0, a); return o; };
  k.cyl(0.8, 0.02, 0xd9d3c3, 0, 0.01, 0, 64);
  if (s.zelle === 'mund') {
    const a = 0.46, b = 0.17, d = 0.4;
    const shell = k.add(new THREE.SphereGeometry(1, 56, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m('membran', { side: THREE.DoubleSide }), 0, y0 + b, 0); shell.scale.set(a, b, d);
    const fillp = k.add(new THREE.SphereGeometry(1, 56, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m('plasma', { transparent: true, opacity: 0.45, depthWrite: false }), 0, y0 + b, 0); fillp.scale.set(a * 0.965, b * 0.93, d * 0.96);
    const top = k.add(new THREE.CircleGeometry(1, 64), m('plasma', { transparent: true, opacity: 0.55, depthWrite: false }), 0, y0 + b - 0.004, 0); top.rotation.x = -Math.PI / 2; top.scale.set(a * 0.965, d * 0.96, 1);
    k.ball(0.095, m('kern'), 0.02, y0 + b - 0.01, 0); mark.kern = V(0.02, y0 + b + 0.09, 0);
    for (let i = 0; i < 16; i++) { const w = i / 16 * 6.283 + r() * 0.2, q = 0.5 + 0.32 * r(); kapsel(m('mito'), a * q * Math.cos(w), y0 + b - 0.005, d * q * Math.sin(w), r() * 3); if (!i) mark.mito = V(a * q, y0 + b + 0.01, 0.02); }
    mark.membran = V(-a, y0 + b, 0); mark.plasma = V(-0.18, y0 + b, 0.2);
  } else {
    const L = s.zelle === 'zwiebel' ? 1.3 : 1.02, H = 0.36, D = 0.42, w = 0.035, mb = 0.012;
    const open = (mat, l, h, d, t, yb) => { k.box(l, t, d, mat, 0, yb + t / 2, 0); k.box(l, h, t, mat, 0, yb + h / 2, -d / 2 + t / 2); k.box(t, h, d, mat, -l / 2 + t / 2, yb + h / 2, 0); k.box(t, h, d, mat, l / 2 - t / 2, yb + h / 2, 0); k.box(l, h * 0.36, t, mat, 0, yb + h * 0.18, d / 2 - t / 2); };
    open(m('wand'), L, H, D, w, y0); open(m('membran'), L - 2 * w, H - w + 0.006, D - 2 * w, mb, y0 + w);
    const li = L - 2 * w - 2 * mb, di = D - 2 * w - 2 * mb, yi = y0 + w + mb;
    k.box(li, 0.075, di, m('plasma', { transparent: true, opacity: 0.6, depthWrite: false }), 0, yi + 0.0375, 0);
    k.box(li, H * 0.62, 0.05, m('plasma', { transparent: true, opacity: 0.4, depthWrite: false }), 0, yi + H * 0.31, -di / 2 + 0.025);
    const vx = 0.06, vl = li * 0.68, v = k.add(new THREE.CapsuleGeometry(0.092, vl - 0.184, 10, 28), m('vak', { transparent: true, opacity: 0.55, depthWrite: false }), vx, yi + 0.165, 0.02); v.rotation.z = Math.PI / 2; mark.vak = V(vx + 0.1, yi + 0.26, 0.02);
    const kx = -li / 2 + 0.095; const kern = k.ball(0.078, m('kern'), kx, yi + 0.14, 0.02); kern.scale.set(0.95, 1, 1); mark.kern = V(kx, yi + 0.22, 0.02);
    for (let i = 0; i < 12; i++) { const x = -li / 2 + 0.06 + (i + 0.3 + 0.4 * r()) * (li - 0.12) / 12, z = i % 2 ? di / 2 - 0.035 : -di / 2 + 0.04; kapsel(m('mito'), x, yi + (i % 2 ? 0.07 : 0.26), z, 1.2 + r() * 0.8); if (i === 8) mark.mito = V(x, yi + 0.27, z); }
    if (s.zelle === 'pest') for (let i = 0; i < 26; i++) { const x = -li / 2 + 0.05 + (i + 0.5 * r()) * (li - 0.1) / 26, q = i % 3, o = k.add(new THREE.SphereGeometry(0.034, 16, 12), m('chloro'), x, yi + [0.075, 0.2, 0.3][q], [di / 2 - 0.04 - 0.02 * r(), -di / 2 + 0.03, -di / 2 + 0.03][q]); o.scale.set(1, q ? 0.8 : 0.5, q ? 0.5 : 0.8); if (i === 19) mark.chloro = V(x, yi + 0.22, -di / 2 + 0.05); }
    mark.wand = V(L / 2, y0 + H, -0.05); mark.membran = V(-L / 2 + w + 0.004, y0 + H, 0.06); mark.plasma = V(L / 2 - 0.16, yi + 0.08, di / 2 - 0.05);
  }
  if (!s.hide) { if (sel && has.includes(sel)) k.label(mark[sel], T(TEILE[sel][0])); }
}
const modell = {
  cam: [V(0.5, 0.95, 1.3), V(0, 0.16, 0)], schem: L3('So sieht es im Mikroskop aus', '显微镜下的样子', 'What it looks like in the microscope'),
  init: { zelle: 'mund', teil: '' },
  ctl: {
    zelle: { t: 'seg', label: L3('Zelle aus', '细胞来自', 'Cell from'), opts: [['mund', L3('Mund (Mensch)', '口腔（人）', 'cheek (human)')], ['zwiebel', L3('Zwiebelhaut', '洋葱表皮', 'onion skin')], ['pest', L3('Wasserpest-Blatt', '水蕴草叶', 'waterweed leaf')]] },
    teil: { t: 'seg', many: true, label: L3('Zeige', '显示', 'Show'), opts: Object.keys(TEILE).map(x => [x, TEILE[x][0]]) }
  },
  see: s => (s.teil ? [s.zelle + ':' + s.teil] : []),
  ro: s => { const n = T(NAME[s.zelle]) + ', ' + T(GR[s.zelle]); return !s.teil ? n : n + ' · ' + T(TEILE[s.teil][0]) + (HAT[s.zelle].includes(s.teil) ? ': ' + T(TEILE[s.teil][1]) : ' ' + T(L3('kommt hier nicht vor', '在这里没有', 'not present here'))); },
  draw: mikro, build
};
window.Sims = window.Sims || {};
window.Sims.zelle3d = makeSim({ modell });
