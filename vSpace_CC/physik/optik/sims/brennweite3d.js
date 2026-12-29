/* Three ways to find a focal length (f = 10 cm) – lesson O-C06, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'fern' (screen b) | 'bank' (object distance g, screen b) | 'fest' (object–screen distance e, lens position x); all in cm
   seen '<teil>:<…>' for sharp positions: 'fern' · 'bank:<g>' · 'fest:<e>:<x>'. Paraxial thin lens. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch } from '../../../shared/labor3.js';
const F = 10, w = (...x) => s => x.includes(s.teil), G = s => (s.teil === 'fest' ? s.x : s.g), B = s => (s.teil === 'fest' ? s.e - s.x : s.b);
const soll = s => (s.teil === 'fern' ? F : G(s) > F ? F * G(s) / (G(s) - F) : Infinity), un = s => Math.abs(1 - B(s) / soll(s)), scharf = s => un(s) < 0.012, A = s => (s.teil === 'fern' ? 0.2 : B(s) / G(s));
const cm = v => nz(v, 1) + ' cm';
const modell = {
  cam: [V(0.25, 0.75, 2.0), V(0, 0.14, 0)],
  schem: s => (s.teil === 'fern' ? L3('Paralleles Licht trifft die Linse', '平行光射到透镜上', 'Parallel light meets the lens') : L3('Strahlen von der Spitze des Gegenstands', '从物体顶端发出的光线', 'Rays from the tip of the object')),
  init: { teil: 'bank', g: 30, b: 20, e: 45, x: 20 },
  ctl: {
    g: { t: 'sl', min: 12, max: 40, step: 1, fmt: cm, label: L3('Gegenstandsweite g (Lampe bis Linse)', '物距 g（灯到透镜）', 'Object distance g (lamp to lens)'), vis: w('bank') },
    b: { t: 'sl', min: 6, max: 45, step: 0.5, fmt: cm, label: L3('Bildweite b (Linse bis Schirm)', '像距 b（透镜到屏）', 'Image distance b (lens to screen)'), vis: w('fern', 'bank') },
    e: { t: 'sl', min: 36, max: 50, step: 1, fmt: cm, label: L3('Abstand e (Lampe bis Schirm)', '距离 e（灯到屏）', 'Distance e (lamp to screen)'), vis: w('fest'), on: s => { s.x = Math.min(s.x, s.e - 10); } },
    x: { t: 'sl', min: 10, max: 40, step: 0.5, fmt: cm, label: L3('Linse verschieben (Abstand zur Lampe)', '移动透镜（到灯的距离）', 'Move the lens (distance to the lamp)'), vis: w('fest'), on: s => { s.x = Math.min(s.x, s.e - 10); } }
  },
  see: s => (s.hide || !scharf(s) ? [] : [s.teil === 'fern' ? 'fern' : s.teil === 'bank' ? 'bank:' + s.g : 'fest:' + s.e + ':' + s.x]),
  ro(s) { const q = T(scharf(s) ? L3('Bild scharf', '像清晰', 'image sharp') : L3('Bild unscharf', '像模糊', 'image blurred')); return s.teil === 'fern' ? 'b = ' + cm(s.b) + ' · ' + q : 'g = ' + cm(G(s)) + ' · b = ' + cm(B(s)) + ' · ' + q; },
  draw(s, g) {
    const g0 = s.teil === 'fern' ? 26 : G(s), b = B(s), M = 300 / Math.max(56, g0 + b + 6), X = x => 20 + (x + g0) * M, y0 = 92, Y = y => y0 - y, h = 26;
    g.line(10, y0, 330, y0, 'stroke:var(--muted);stroke-width:.8'); g.s.el('ellipse', { cx: X(0), cy: y0, rx: 5, ry: 60, style: 'fill:' + COL.blue + ';opacity:.35' });
    [-F, F].forEach(x => { g.dot(X(x), y0, 'var(--text)', 2.2); g.tx(X(x), y0 + 13, 'F', 10, 'middle', 'var(--text)', 700); });
    const bs = soll(s), farb = COL.gold, SX = X(b); g.line(SX, 24, SX, 160, 'stroke:var(--text);stroke-width:2.4'); g.tx(SX, 172, T(L3('Schirm', '屏', 'screen')), 10, 'middle', 'var(--text)', 600);
    if (s.teil !== 'fern') { g.line(X(-g0), y0, X(-g0), Y(h), 'stroke:' + COL.red + ';stroke-width:3'); g.poly([[X(-g0) - 4, Y(h - 5)], [X(-g0) + 4, Y(h - 5)], [X(-g0), Y(h + 4)]], 'fill:' + COL.red); }
    [44, 0, -44].forEach(p => { const y1 = s.teil === 'fern' ? p : h; g.line(X(-g0), Y(y1), X(0), Y(p), 'stroke:' + farb + ';stroke-width:1.4'); if (s.hide) return; const yb = s.teil === 'fern' ? 0 : -h * bs / g0, m = bs === Infinity ? -h / g0 : (yb - p) / bs, e = Math.min(b, 330); g.line(X(0), Y(p), X(e), Y(p + m * e), 'stroke:' + farb + ';stroke-width:1.4'); });
  },
  build(s, k) {
    tisch(k, 2.3, 0.8, 0xb98f55); const g0 = s.teil === 'fern' ? 30 : G(s), b = B(s), M = 0.036, L = s.teil === 'fern' ? 45 : s.teil === 'fest' ? s.e : Math.max(50, g0 + b), X = c => (c - (s.teil === 'fern' ? 34 : L / 2)) * M;
    k.box(2.05, 0.03, 0.09, 0x59626a, 0, 0.02, 0); for (let i = 0; i <= 11; i++) k.box(0.003, 0.004, 0.09, 0xe8e4d8, -1 + i * 5 * M, 0.036, 0);
    const y = 0.32, xl = X(g0), xs = X(g0 + b); k.rod(V(xl, 0.03, 0), V(xl, y - 0.13, 0), 0.01, 0x8a9299); const li = k.ball(0.13, k.glass(0x9fd0e6, 0.45), xl, y, 0); li.scale.set(0.16, 1, 1); const ri = k.add(new THREE.TorusGeometry(0.132, 0.009, 10, 48), 0x33414a, xl, y, 0); ri.rotation.y = Math.PI / 2;
    k.rod(V(xs, 0.03, 0), V(xs, y - 0.22, 0), 0.01, 0x8a9299); k.box(0.012, 0.46, 0.46, 0xf4f1e8, xs, y, 0);
    /* object: a letter F made of glowing bars, image on the screen: upside down and side-reversed */
    const FORM = [[0, 0, 0.018, 0.11], [0.03, 0.046, 0.06, 0.018], [0.022, 0.004, 0.044, 0.018]], bars = (x, m, sc, col, op) => FORM.forEach(([z, dy, wz, hy]) => { const mt = new THREE.MeshBasicMaterial({ color: col, transparent: op < 1, opacity: op, depthWrite: op === 1 }); const o = k.add(new THREE.BoxGeometry(0.004, hy * m, wz * m), mt, x, y + sc * dy * m, sc * z * m, false); o.receiveShadow = false; return o; });
    if (s.teil === 'fern') { for (let i = -1; i <= 1; i++) k.arrow(V(-1.05, y + i * 0.08, 0), V(xl - 0.12, y + i * 0.08, 0), 0.005, 0xe0a91f); k.label(V(-0.75, y + 0.16, 0), T(L3('Licht von einem fernen Haus', '来自远处房子的光', 'light from a distant house'))); }
    else { const xo = X(0); k.box(0.1, 0.24, 0.24, 0x33414a, xo - 0.055, y, 0); k.rod(V(xo - 0.05, 0.03, 0), V(xo - 0.05, y - 0.12, 0), 0.01, 0x8a9299); bars(xo, 1, 1, 0xffd45e, 1); k.label(V(xo - 0.05, y + 0.16, 0), T(L3('Lampe', '灯', 'lamp'))); }
    if (!s.hide) { const m = Math.min(3.2, s.teil === 'fern' ? 0.45 : A(s)), u = Math.min(0.16, un(s) * 0.17); if (scharf(s)) bars(xs - 0.009, m, -1, 0xd98a00, 1); else { const n = 14; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; FORM.forEach(([z, dy, wz, hy]) => { const mt = new THREE.MeshBasicMaterial({ color: 0xe8a020, transparent: true, opacity: 0.09, depthWrite: false }); k.add(new THREE.BoxGeometry(0.002, hy * m, wz * m), mt, xs - 0.009 - i * 0.0004, y - dy * m + Math.sin(a) * u, -z * m + Math.cos(a) * u, false); }); } } }
    k.label(V((xl + xs) / 2, 0.02, 0.16), 'b = ' + cm(b)); if (s.teil !== 'fern') k.label(V((X(0) + xl) / 2, 0.02, 0.16), 'g = ' + cm(g0));
  }
};
window.Sims = window.Sims || {};
window.Sims.brennweite3d = makeSim({ modell });
