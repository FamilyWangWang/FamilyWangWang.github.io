/* Working with a microscope – lesson L-B03, built on mathe/idee/sims/kit3d.js (ES module).
   keys obj 4 | 10 | 40 (eyepiece 10×), fok focus knob −10…10 (sharp at 5 / 4 / 4), x slide position in mm, probe 'f' | 'zwiebel', iod stain, flach cover glass dropped flat (air bubbles), tipp 0 | 0.03 | 0.3 | 3
   seen 's:<probe>:<obj>' (sharp) · 'kern' (nuclei visible, no bubbles). Field of view 18 mm : objective; onion cells 0.30 × 0.08 mm. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, GLAS } from '../../../shared/labor3.js';
const FELD = o => 18 / o, F0 = { 4: 5, 10: 4, 40: 4 }, KN = { 4: 0.5, 10: 0.9, 40: 1.8 }, un = s => { const d = Math.abs(s.fok - F0[s.obj]); return s.obj === 4 && d <= 1 ? 0 : d * KN[s.obj]; }, scharf = s => un(s) === 0;
const kern = s => s.probe === 'zwiebel' && s.obj === 40 && scharf(s) && s.iod && !s.flach; let uid = 0;
const modell = {
  cam: [V(1.0, 0.85, 1.75), V(0, 0.55, 0)], schem: L3('Blick durch das Okular', '从目镜里看到的', 'View through the eyepiece'),
  init: { obj: 4, fok: 0, x: 0, probe: 'f', iod: false, flach: false, tipp: 0 },
  ctl: {
    obj: { t: 'seg', label: L3('Objektiv', '物镜', 'Objective'), opts: [[4, '4×'], [10, '10×'], [40, '40×']] },
    fok: { t: 'sl', min: -10, max: 10, step: 1, fmt: v => nz(v), label: L3('Drehknopf für die Schärfe', '调焦旋钮', 'Focus knob') },
    x: { t: 'sl', min: -2, max: 2, step: 0.25, fmt: v => nz(v) + ' mm', label: L3('Objektträger schieben (+ = nach rechts)', '移动载玻片（+ 表示向右）', 'Move the slide (+ = to the right)') },
    iod: { t: 'tog', label: L3('Mit Iodlösung anfärben', '用碘液染色', 'Stain with iodine solution') },
    flach: { t: 'seg', label: L3('Deckglas auflegen', '盖盖玻片', 'Put on the cover glass'), opts: [[true, L3('flach fallen lassen', '平着放下', 'drop it flat')], [false, L3('schräg absenken', '斜着慢慢放下', 'lower it at a slant')]] },
    tipp: { t: 'seg', label: L3('Länge einer Zelle', '一个细胞的长度', 'Length of one cell'), opts: [[0.03, L3('0,03 mm', '0.03 mm', '0.03 mm')], [0.3, L3('0,3 mm', '0.3 mm', '0.3 mm')], [3, L3('3 mm', '3 mm', '3 mm')]] }
  },
  flags: ['messen'],
  see: s => (s.hide ? [] : [scharf(s) && 's:' + s.probe + ':' + s.obj, kern(s) && 'kern'].filter(Boolean)),
  ro: s => fill(L3('Okular 10× · Objektiv {o}× · Bild {q}', '目镜 10× · 物镜 {o}× · 图像{q}', 'Eyepiece 10× · objective {o}× · image {q}'), { o: s.obj, q: T(scharf(s) ? L3('scharf', '清晰', 'sharp') : L3('unscharf', '模糊', 'blurred')) }),
  draw(s, g) {
    const R = 78, cx = 98, cy = 86, S = 2 * R / FELD(s.obj), id = 'mk' + (++uid), NS = 'http://www.w3.org/2000/svg', X = x => cx - (x + s.x) * S, Y = y => cy + y * S;
    const cp = g.s.el('clipPath', { id }), ci = document.createElementNS(NS, 'circle'); ci.setAttribute('cx', cx); ci.setAttribute('cy', cy); ci.setAttribute('r', R); cp.append(ci);
    g.s.el('circle', { cx, cy, r: R, style: 'fill:' + (s.probe === 'zwiebel' && s.iod ? '#f3e7c0' : '#f2f5ee') }); const aussen = g.s.el('g', { 'clip-path': `url(#${id})` }), innen = document.createElementNS(NS, 'g'); aussen.append(innen); if (un(s)) innen.style.filter = `blur(${Math.min(9, un(s))}px)`;
    const p = (d, style) => innen.append(g.s.el('path', { d, style })), dis = (x, y, r) => `M${(x - r).toFixed(1)},${y.toFixed(1)}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0`;
    if (s.hide) g.tx(cx, cy + 10, '?', 34, 'middle', COL.red, 700);
    else if (s.probe === 'f') { const q = [[-0.4, -0.7], [-0.4, 0.7], [0.45, 0.7], [0.45, 0.45], [-0.12, 0.45], [-0.12, 0.12], [0.25, 0.12], [0.25, -0.13], [-0.12, -0.13], [-0.12, -0.7]]; p('M' + q.map(([a, b]) => X(a).toFixed(1) + ',' + Y(b).toFixed(1)).join('L') + 'Z', 'fill:#26303a'); }
    else {
      const L = 0.3, B = 0.08, f = FELD(s.obj) / 2 + 0.3, n = Math.ceil(f / B), m = Math.ceil(f / L); let w = '', k = '';
      for (let j = -n; j <= n; j++) { const off = (((j * 7) % 5) / 5) * L, y0 = Y(j * B), y1 = Y((j + 1) * B); w += `M${X(-f - 2.5)},${y0.toFixed(1)}L${X(f + 2.5)},${y0.toFixed(1)}`; for (let i = -m - 8; i <= m + 8; i++) { const x = X(i * L + off); if (x < cx - R - 90 || x > cx + R + 90) continue; w += `M${x.toFixed(1)},${y0.toFixed(1)}L${(x + 0.012 * S * (j % 2 ? 1 : -1)).toFixed(1)},${y1.toFixed(1)}`; k += dis(X((i + 0.3 + 0.4 * (((i + 3 * j) % 3 + 3) % 3) / 2) * L + off), Y((j + ((i + j) % 2 ? 0.28 : 0.72)) * B), Math.max(0.5, 0.0095 * S)); } }
      p(k, 'fill:' + (s.iod ? '#a35c12' : '#e6ebdf') + (s.iod ? '' : ';stroke:#d5dccb;stroke-width:.6')); p(w, 'fill:none;stroke:' + (s.iod ? '#b98a34' : '#9fae8f') + ';stroke-width:' + (s.obj === 4 ? 0.6 : s.obj === 10 ? 1.2 : 2.4));
      if (s.flach) { let b = ''; [[0.02, 0.05, 0.07], [-0.12, -0.09, 0.05], [0.5, -0.3, 0.16], [-0.7, 0.4, 0.22], [1.3, 0.9, 0.3], [-1.4, -1, 0.26]].forEach(([x, y, r]) => { b += dis(X(x), Y(y), r * S); }); p(b, 'fill:rgba(255,255,255,.75);stroke:#1c2228;stroke-width:4'); }
    }
    g.s.el('circle', { cx, cy, r: R, style: 'fill:none;stroke:#26303a;stroke-width:4' });
    g.tx(196, 44, T(L3('Bildfeld:', '视野宽度：', 'Field of view:')), 11, 'start', 'var(--muted)', 600); g.tx(196, 62, s.hide && s.messen ? '?' : nz(FELD(s.obj), 2) + ' mm', 15, 'start', 'var(--text)', 700);
    if (s.messen) { g.line(cx - R, 174, cx + R, 174, 'stroke:' + COL.red + ';stroke-width:1.6'); [-R, R].forEach(d => g.line(cx + d, 169, cx + d, 179, 'stroke:' + COL.red + ';stroke-width:1.6')); }
  },
  build(s, k) {
    tisch(k, 1.6, 1); const D = 0x33414a, H = 0x59666f; k.box(0.44, 0.06, 0.52, D, 0, 0.03, -0.02); k.box(0.1, 0.62, 0.1, H, 0, 0.36, -0.24); k.box(0.11, 0.08, 0.3, H, 0, 0.69, -0.12);
    const yt = 0.32 + s.fok * 0.002; k.box(0.4, 0.022, 0.32, D, 0, yt - 0.011, 0.02); k.cyl(0.05, 0.05, 0xf6e9a8, 0, 0.085, 0.02, 32); k.add(new THREE.CylinderGeometry(0.03, 0.045, 0.16, 32, 1, true), k.glass(0xfff0a0, 0.35), 0, 0.19, 0.02, false);
    [-1, 1].forEach(d => { const r = k.cyl(0.055, 0.035, 0x1f282e, d * 0.075, 0.2, -0.24, 32); r.rotation.z = Math.PI / 2; const m = k.box(0.004, 0.012, 0.05, 0xe0a91f, d * 0.094, 0.2, -0.24); m.rotation.x = s.fok * 0.25; });
    const xs = s.x * 0.05; k.box(0.34, 0.006, 0.11, k.glass(GLAS, 0.55), xs, yt + 0.004, 0.02); k.box(0.09, 0.003, 0.09, k.glass(0xffffff, 0.5), xs, yt + 0.009, 0.02); k.box(0.045, 0.002, 0.045, s.probe === 'f' ? 0x26303a : s.iod ? 0xc98a2a : 0xdfe6cf, xs, yt + 0.0075, 0.02);
    k.cyl(0.065, 0.025, 0x1f282e, 0, 0.64, 0.02, 32); const Lg = { 4: 0.1, 10: 0.17, 40: 0.255 }, RI = { 4: 0xc44832, 10: 0xe0b52a, 40: 0x2f6fae }, fol = [4, 10, 40], i0 = fol.indexOf(s.obj);
    fol.forEach((o, i) => { const a = ((i - i0 + 3) % 3) * 2 * Math.PI / 3, tilt = i === i0 ? 0 : 0.75, l = Lg[o], dir = V(Math.sin(a) * Math.sin(tilt), -Math.cos(tilt), -Math.cos(a) * 0 + (i === i0 ? 0 : Math.cos(a) * -Math.sin(tilt) * -0.6)).normalize(), p0 = V(0, 0.632, 0.02).addScaledVector(dir, 0.01), p1 = p0.clone().addScaledVector(dir, l); k.rod(p0, p1, 0.024, 0xb8c0c5); k.rod(p0.clone().addScaledVector(dir, l * 0.45), p0.clone().addScaledVector(dir, l * 0.45 + 0.018), 0.026, RI[o]); });
    k.rod(V(0, 0.65, 0.02), V(0, 0.78, 0.02), 0.045, H); k.rod(V(0, 0.76, 0.02), V(0, 0.98, 0.2), 0.036, D); k.rod(V(0, 0.98, 0.2), V(0, 1.04, 0.25), 0.043, 0x1f282e);
    k.label(V(-0.3, 1.0, 0.25), T(L3('Okular', '目镜', 'eyepiece')) + ' 10×'); k.label(V(-0.34, 0.5, 0.05), T(L3('Objektiv', '物镜', 'objective')) + ' ' + s.obj + '×'); k.label(V(0.42, yt - 0.04, 0.12), T(L3('Objektträger', '载玻片', 'slide'))); k.label(V(0.42, 0.1, -0.24), T(L3('Schärfe', '调焦', 'focus')));
  }
};
window.Sims = window.Sims || {};
window.Sims.mikro3d = makeSim({ modell });
