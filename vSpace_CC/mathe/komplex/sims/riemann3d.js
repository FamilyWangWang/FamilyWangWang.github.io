/* Komplexe Zahlen 2 – Wurzeln und Riemannsche Fläche, Riemannsche Zahlenkugel, Funktionen als Flächen, Mandelbrot/Julia (ES module).
   Gauss plane: Re → world +x, Im → world −z.
   mode 'root': w = a + b·i (a, b: −4 … 4, integers), n = 2 … 6. The n solutions of zⁿ = w: modulus |w|^(1/n), angles (arg w + k·360°)/n.
       Above the plane the Riemann surface of the n-th root: n sheets stacked like a spiral staircase (height ∝ angle).
       turn = 0 … 6 (turns, step 1/8): a probe walks round |z| = |w| starting at w; the root that follows it continuously
       is |w|^(1/n)·e^(i(arg w + 2π·turn)/n). After 1 turn it is the next root, after n turns it is back.
   mode 'sphere': stereographic projection onto the unit sphere (centre 0, plane through the equator, N = north pole).
       z = x + iy ↦ (2x, 2y, |z|² − 1)/(|z|² + 1). shape: 'pt' (z = a + b·i, step 0.5), 'circ' (|z| = ρ), 'line' (Re z = a).
       inv: also 1/z (orange); on the sphere 1/z is the image under the 180° turn about the real axis.
   mode 'fun': f ∈ sq (z²), cube (z³), exp (eᶻ), inv (1/z) over −2 ≤ x, y ≤ 2; part 're' / 'im' is drawn as a surface,
       lev: level lines of Re f (red) and Im f (blue) on the floor. Probe z₀ = x + y·i (step 0.25).
       Where f'(z₀) ≠ 0 the level lines cross at right angles.
   mode 'fract': c = cx + cy·i (step 0.05); view 'mand' (escape-time landscape of z ↦ z² + c, z₀ = 0, over the c-plane)
       or 'julia' (filled Julia set of the current c over the z-plane). Inside points form the plateau.
   apply(cfg) keys: mode, a, b, n, turn, shape, rho, inv, f, part, lev, x, y, cx, cy, view, hide, reset, locked
   seen: root 'r:<a>:<b>:<n>' · 'loop:<n>:<k>' (turn = k integer ≥ 1, k ≤ n)
         sphere 'p:<a>:<b>' · 'eq' (pt with |z| = 1) · 'south' (pt 0) · 'c:<ρ>' · 'l:<a>' · 'ip:<a>:<b>' / 'ic:<ρ>' / 'il:<a>' (inv on)
         fun 'v:<f>:<part>' · 'lev:<f>' · 'pr:<f>:<x>:<y>' · 'crit:<f>' (f'(z₀) = 0)
         fract 'c:<cx>:<cy>:in|out' · 'per:<k>' (inside, orbit tends to a k-cycle) · 'j:<cx>:<cy>:conn|dust' (julia view).
   Registers window.Sims.riemann3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
import { sprite, arrow } from '../../vektoren/sims/coords3d.js';
import { fmtC } from './complex3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = 2 * Math.PI;
const STR = {
  a: L3('Realteil a', '实部 a', 'Real part a'), b: L3('Imaginärteil b', '虚部 b', 'Imaginary part b'), n: L3('Wurzelexponent n', '根指数 n', 'Root index n'),
  turn: L3('Umläufe um den Nullpunkt', '绕原点的圈数', 'Turns round the origin'),
  shape: L3('Figur in der Ebene', '平面中的图形', 'Figure in the plane'), shO: { pt: L3('Punkt', '点', 'point'), circ: L3('Kreis |z| = ρ', '圆 |z| = ρ', 'circle |z| = ρ'), line: L3('Gerade Re z = a', '直线 Re z = a', 'line Re z = a') },
  rho: L3('Radius ρ', '半径 ρ', 'Radius ρ'), inv: L3('auch 1/z zeigen', '同时显示 1/z', 'also show 1/z'),
  f: L3('Funktion f(z)', '函数 f(z)', 'Function f(z)'), part: L3('Fläche', '曲面', 'Surface'), pO: { re: L3('Re f', 'Re f', 'Re f'), im: L3('Im f', 'Im f', 'Im f') },
  lev: L3('Höhenlinien von Re f und Im f', 'Re f 与 Im f 的等高线', 'Level lines of Re f and Im f'),
  x: L3('Realteil x von z₀', 'z₀ 的实部 x', 'Real part x of z₀'), y: L3('Imaginärteil y von z₀', 'z₀ 的虚部 y', 'Imaginary part y of z₀'),
  cx: L3('Realteil von c', 'c 的实部', 'Real part of c'), cy: L3('Imaginärteil von c', 'c 的虚部', 'Imaginary part of c'),
  view: L3('Landschaft', '地形', 'Landscape'), vO: { mand: L3('Mandelbrot-Menge', '曼德博集合', 'Mandelbrot set'), julia: L3('Julia-Menge zu c', 'c 的朱利亚集合', 'Julia set of c') },
  roR: L3('w = {w} · |w| = {m} · arg w = {g} · Wurzeln: Betrag {r}, Abstand {d}° · mitgeführte Wurzel: {z}', 'w = {w} · |w| = {m} · arg w = {g} · 根：模 {r}，间隔 {d}° · 跟随的根：{z}', 'w = {w} · |w| = {m} · arg w = {g} · roots: modulus {r}, spacing {d}° · root followed: {z}'),
  roW0: L3('w = 0: einzige Lösung z = 0', 'w = 0：唯一解 z = 0', 'w = 0: only solution z = 0'),
  roP: L3('z = {z} ↦ Kugelpunkt ({X} | {Y} | {Z})', 'z = {z} ↦ 球面点 ({X} | {Y} | {Z})', 'z = {z} ↦ sphere point ({X} | {Y} | {Z})'),
  roPi: L3(' · 1/z = {i} ↦ ({X} | {Y} | {Z})', ' · 1/z = {i} ↦ ({X} | {Y} | {Z})', ' · 1/z = {i} ↦ ({X} | {Y} | {Z})'), roP0: L3(' · 1/z: nicht definiert (↦ Nordpol, „∞“)', ' · 1/z：无定义（↦ 北极，“∞”）', ' · 1/z: undefined (↦ north pole, “∞”)'),
  roC: L3('Bild: Breitenkreis in der Höhe Z = {Z}', '像：高度 Z = {Z} 处的纬线圈', 'Image: circle of latitude at height Z = {Z}'),
  roCi: L3(' · 1/z liegt auf |z| = {r}', ' · 1/z 位于 |z| = {r} 上', ' · 1/z lies on |z| = {r}'),
  roL: L3('Bild: ein Kreis auf der Kugel durch den Nordpol', '像：球面上经过北极的圆', 'Image: a circle on the sphere through the north pole'),
  roLi: L3(' · 1/z: Kreis durch 0 mit Mittelpunkt {m} und Radius {r}', ' · 1/z：经过 0 的圆，圆心 {m}，半径 {r}', ' · 1/z: circle through 0 with centre {m} and radius {r}'), roL0: L3(' · 1/z: wieder die imaginäre Achse', ' · 1/z：仍是虚轴', ' · 1/z: the imaginary axis again'),
  roF: L3('f(z₀) = {f} · f\'(z₀) = {d} · Höhenlinien schneiden sich {a}', 'f(z₀) = {f} · f\'(z₀) = {d} · 等高线相交{a}', 'f(z₀) = {f} · f\'(z₀) = {d} · level lines cross {a}'),
  rt: L3('rechtwinklig', '成直角', 'at right angles'), nrt: L3('nicht rechtwinklig (f\' = 0)', '不成直角（f\' = 0）', 'not at right angles (f\' = 0)'), pole: L3('f(0) ist nicht definiert (Polstelle)', 'f(0) 无定义（极点）', 'f(0) is undefined (pole)'),
  roM: L3('c = {c} · Bahn von 0: {o}', 'c = {c} · 0 的轨道：{o}', 'c = {c} · orbit of 0: {o}'),
  bnd: L3('bleibt beschränkt', '保持有界', 'stays bounded'), esc: L3('entweicht nach ∞ (|z| größer als 2 nach {k} Schritten)', '逃逸到 ∞（{k} 步后 |z| 大于 2）', 'escapes to ∞ (|z| greater than 2 after {k} steps)'),
  cyc: L3('läuft in einen {k}er-Zyklus', '趋于 {k} 周期', 'runs into a {k}-cycle'), fix: L3('läuft in einen Fixpunkt', '趋于不动点', 'runs into a fixed point'),
  jc: L3(' · Julia-Menge zusammenhängend', ' · 朱利亚集合连通', ' · Julia set connected'), jd: L3(' · Julia-Menge zerfällt in Staub', ' · 朱利亚集合碎成尘埃', ' · Julia set falls apart into dust'),
  tR: L3('Die n Lösungen von zⁿ = w', 'zⁿ = w 的 n 个解', 'The n solutions of zⁿ = w'), tS: L3('Schnitt durch die Kugel (Ebene durch 0, N und z)', '球的截面（经过 0、N 和 z 的平面）', 'Section through the sphere (plane through 0, N and z)'),
  tF: L3('{p} von f, von oben (rot: hoch, blau: tief)', '从上方看 f 的 {p}（红：高，蓝：低）', '{p} of f from above (red: high, blue: low)'), tM: L3('Von oben, mit der Bahn von 0', '从上方看，含 0 的轨道', 'From above, with the orbit of 0'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
const r2 = x => Math.round(x * 100) / 100;
const deg = (x, y) => { let a = Math.atan2(y, x) * 180 / Math.PI; if (a < -1e-9) a += 360; return Math.abs(a) < 1e-9 || Math.abs(a - 360) < 1e-9 ? 0 : a; };
const fmtDeg = a => N(Math.round(a * 10) / 10, Number.isInteger(Math.round(a * 10) / 10) ? 0 : 1) + '°';
/* root */
export function roots(a, b, n) { const m = Math.pow(Math.hypot(a, b), 1 / n), g = Math.atan2(b, a); return Array.from({ length: n }, (_, k) => [m * Math.cos((g + TAU * k) / n), m * Math.sin((g + TAU * k) / n)]); }
/* sphere */
export const stereo = (x, y) => { const q = x * x + y * y; return [2 * x / (q + 1), 2 * y / (q + 1), (q - 1) / (q + 1)]; };
const cinv = (x, y) => { const q = x * x + y * y; return [x / q, -y / q]; };
/* fun */
export const FN = {
  sq: { f: (x, y) => [x * x - y * y, 2 * x * y], d: (x, y) => [2 * x, 2 * y], H: 4, lv: 0.5, tx: 'z²' },
  cube: { f: (x, y) => [x * x * x - 3 * x * y * y, 3 * x * x * y - y * y * y], d: (x, y) => [3 * (x * x - y * y), 6 * x * y], H: 8, lv: 1, tx: 'z³' },
  exp: { f: (x, y) => [Math.exp(x) * Math.cos(y), Math.exp(x) * Math.sin(y)], d: (x, y) => [Math.exp(x) * Math.cos(y), Math.exp(x) * Math.sin(y)], H: 4, lv: 0.5, tx: 'eᶻ' },
  inv: { f: (x, y) => { const q = x * x + y * y; return [x / q, -y / q]; }, d: (x, y) => { const q = (x * x + y * y) ** 2; return [-(x * x - y * y) / q, 2 * x * y / q]; }, H: 2, lv: 0.25, tx: '1/z' }
};
/* fract */
export function orbit(cx, cy, z0 = [0, 0], max = 3000) {
  let x = z0[0], y = z0[1]; const pts = [[x, y]];
  for (let k = 1; k <= max; k++) { const nx = x * x - y * y + cx; y = 2 * x * y + cy; x = nx; if (k <= 40) pts.push([x, y]); if (x * x + y * y > 4) return { esc: k, pts }; }
  // period
  const ref = [x, y]; let px = x, py = y;
  for (let k = 1; k <= 16; k++) { const nx = px * px - py * py + cx; py = 2 * px * py + cy; px = nx; if (Math.hypot(px - ref[0], py - ref[1]) < 1e-6) return { esc: 0, per: k, pts }; }
  return { esc: 0, per: 0, pts };
}
const MAXI = 80;
function escT(zx, zy, cx, cy) { let x = zx, y = zy; for (let k = 0; k < MAXI; k++) { const x2 = x * x, y2 = y * y; if (x2 + y2 > 16) return k + 1 - Math.log2(Math.log2(x2 + y2) / 2); y = 2 * x * y + cy; x = x2 - y2 + cx; } return -1; }
const MW = { mand: { x0: -2.2, x1: 0.8, y0: -1.5, y1: 1.5 }, julia: { x0: -1.8, x1: 1.8, y0: -1.8, y1: 1.8 } };

function makeFlat(init) {
  const st = Object.assign({ mode: 'root', a: 0, b: 4, n: 2, turn: 0, shape: 'pt', rho: 1, inv: false, f: 'sq', part: 're', lev: false, x: 1, y: 1, cx: 0, cy: 0, view: 'mand', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = r2(Math.round(v / step) * step); }) });
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    const nf = v => N(v, Number.isInteger(v) ? 0 : 2).replace('-', '−');
    ctl.shape = seg('shape', ['pt', 'circ', 'line'], v => T(STR.shO[v]));
    ctl.f = seg('f', ['sq', 'cube', 'exp', 'inv'], v => FN[v].tx);
    ctl.view = seg('view', ['mand', 'julia'], v => T(STR.vO[v]));
    ctl.part = seg('part', ['re', 'im'], v => T(STR.pO[v]));
    ctl.a = sl('a', -4, 4, 0.5, nf); ctl.b = sl('b', -4, 4, 0.5, nf);
    ctl.n = sl('n', 2, 6, 1, v => N(v, 0));
    ctl.turn = sl('turn', 0, 6, 0.125, v => N(v, 3).replace(/[.,]?0+$/, ''));
    ctl.rho = sl('rho', 0.5, 4, 0.5, nf);
    ctl.x = sl('x', -2, 2, 0.25, nf); ctl.y = sl('y', -2, 2, 0.25, nf);
    ctl.cx = sl('cx', -2, 0.6, 0.05, nf); ctl.cy = sl('cy', -1.2, 1.2, 0.05, nf);
    ctl.inv = tg('inv'); ctl.lev = tg('lev');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  function visible(k) {
    const M = st.mode;
    if (M === 'root') return ['a', 'b', 'n', 'turn'].includes(k);
    if (M === 'sphere') return k === 'shape' || k === 'inv' || (st.shape === 'pt' && (k === 'a' || k === 'b')) || (st.shape === 'circ' && k === 'rho') || (st.shape === 'line' && k === 'a');
    if (M === 'fun') return ['f', 'part', 'lev', 'x', 'y'].includes(k);
    return ['view', 'cx', 'cy'].includes(k);
  }
  function update() {
    const M = st.mode;
    if (M === 'root') { st.a = Math.round(st.a); st.b = Math.round(st.b); if (st.turn > st.n) st.turn = st.n; }
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = visible(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'root') {
      see(`r:${st.a}:${st.b}:${st.n}`); if (Number.isInteger(st.turn) && st.turn >= 1) see(`loop:${st.n}:${st.turn}`);
      if (!st.a && !st.b) ro = T(STR.roW0);
      else { const m = Math.hypot(st.a, st.b), g = Math.atan2(st.b, st.a) + TAU * st.turn, rr = Math.pow(m, 1 / st.n);
        ro = T(STR.roR).replace('{w}', fmtC(st.a, st.b)).replace('{m}', N(m, Number.isInteger(m) ? 0 : 2)).replace('{g}', fmtDeg(deg(st.a, st.b))).replace('{r}', N(rr, Number.isInteger(r2(rr)) ? 0 : 2)).replace('{d}', fmtDeg(360 / st.n)).replace('{z}', fmtC(rr * Math.cos(g / st.n), rr * Math.sin(g / st.n))); }
    } else if (M === 'sphere') {
      const P = v => N(v, 2);
      if (st.shape === 'pt') {
        see(`p:${st.a}:${st.b}`); if (Math.abs(Math.hypot(st.a, st.b) - 1) < 1e-9) see('eq'); if (!st.a && !st.b) see('south'); if (st.inv) see(`ip:${st.a}:${st.b}`);
        const s = stereo(st.a, st.b); ro = T(STR.roP).replace('{z}', fmtC(st.a, st.b)).replace('{X}', P(s[0])).replace('{Y}', P(s[1])).replace('{Z}', P(s[2]));
        if (st.inv) { if (!st.a && !st.b) ro += T(STR.roP0); else { const i = cinv(st.a, st.b), t = stereo(i[0], i[1]); ro += T(STR.roPi).replace('{i}', fmtC(i[0], i[1])).replace('{X}', P(t[0])).replace('{Y}', P(t[1])).replace('{Z}', P(t[2])); } }
      } else if (st.shape === 'circ') {
        see('c:' + st.rho); if (st.inv) see('ic:' + st.rho);
        ro = T(STR.roC).replace('{Z}', P((st.rho ** 2 - 1) / (st.rho ** 2 + 1))); if (st.inv) ro += T(STR.roCi).replace('{r}', N(1 / st.rho, 2));
      } else {
        see('l:' + st.a); if (st.inv) see('il:' + st.a);
        ro = T(STR.roL); if (st.inv) ro += st.a ? T(STR.roLi).replace('{m}', fmtC(1 / (2 * st.a), 0)).replace('{r}', N(1 / (2 * Math.abs(st.a)), 2)) : T(STR.roL0);
      }
    } else if (M === 'fun') {
      see(`v:${st.f}:${st.part}`); if (st.lev) see('lev:' + st.f); see(`pr:${st.f}:${st.x}:${st.y}`);
      const F = FN[st.f];
      if (st.f === 'inv' && !st.x && !st.y) ro = T(STR.pole);
      else { const v = F.f(st.x, st.y), d = F.d(st.x, st.y), crit = Math.hypot(d[0], d[1]) < 1e-9; if (crit) see('crit:' + st.f);
        ro = T(STR.roF).replace('{f}', fmtC(v[0], v[1])).replace('{d}', fmtC(d[0], d[1])).replace('{a}', T(crit ? STR.nrt : STR.rt)); }
    } else {
      const o = orbit(st.cx, st.cy), inn = !o.esc; see(`c:${st.cx}:${st.cy}:${inn ? 'in' : 'out'}`); if (inn && o.per) see('per:' + o.per);
      if (st.view === 'julia') see(`j:${st.cx}:${st.cy}:${inn ? 'conn' : 'dust'}`);
      ro = T(STR.roM).replace('{c}', fmtC(st.cx, st.cy)).replace('{o}', !inn ? T(STR.esc).replace('{k}', o.esc) : o.per === 1 ? T(STR.fix) : o.per ? T(STR.cyc).replace('{k}', o.per) : T(STR.bnd));
      if (st.view === 'julia') ro += T(inn ? STR.jc : STR.jd);
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    if (M === 'root') {
      s.txt(170, 12, T(STR.tR), 9, 'middle', 'var(--muted)', 600);
      const K = 24, cx = 170, cy = 92, X = x => cx + x * K, Y = y => cy - y * K;
      line(X(-3.3), cy, X(3.3), cy, 'stroke:var(--muted)'); line(cx, Y(-3.2), cx, Y(3.2), 'stroke:var(--muted)');
      s.el('circle', { cx, cy, r: K, style: 'fill:none;stroke:var(--muted);stroke-dasharray:2 2' });
      if (st.hide || (!st.a && !st.b)) return;
      const R = roots(st.a, st.b, st.n), m = Math.pow(Math.hypot(st.a, st.b), 1 / st.n);
      s.el('circle', { cx, cy, r: m * K, style: 'fill:none;stroke:#7b4fb3;stroke-width:0.8' });
      s.el('polygon', { points: R.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' '), style: 'fill:#7b4fb3;fill-opacity:0.12;stroke:#7b4fb3' });
      R.forEach(p => s.el('circle', { cx: X(p[0]), cy: Y(p[1]), r: 3.2, style: 'fill:#7b4fb3' }));
      const wx = Math.max(-3.3, Math.min(3.3, st.a)), wy = Math.max(-3.2, Math.min(3.2, st.b)); s.el('circle', { cx: X(wx), cy: Y(wy), r: 3.5, style: 'fill:#c0392b' }); s.txt(X(wx) + 5, Y(wy) + (wy > 2.4 ? 11 : -4), 'w', 9, 'start', '#c0392b', 700);
      const g = Math.atan2(st.b, st.a) + TAU * st.turn; s.el('circle', { cx: X(m * Math.cos(g / st.n)), cy: Y(m * Math.sin(g / st.n)), r: 5, style: 'fill:none;stroke:#e08a1e;stroke-width:2' });
    } else if (M === 'sphere') {
      s.txt(170, 12, T(STR.tS), 9, 'middle', 'var(--muted)', 600);
      const K = 50, cx = 170, cy = 100, X = x => cx + x * K, Y = y => cy - y * K;
      line(X(-3.2), cy, X(3.2), cy, 'stroke:var(--muted)'); s.el('circle', { cx, cy, r: K, style: 'fill:#dce8f4;stroke:#2f6fae' });
      s.el('circle', { cx, cy: Y(1), r: 2.5, style: 'fill:#222' }); s.txt(cx + 5, Y(1) - 3, 'N', 9, 'start', 'var(--text)', 700);
      if (st.hide) return;
      const ray = (r, col) => { const q = r * r, sx = 2 * r / (q + 1), sz = (q - 1) / (q + 1), ex = Math.max(-3.2, Math.min(3.2, r)); line(cx, Y(1), X(ex), Y(r === ex ? 0 : 1 - ex / r), `stroke:${col};stroke-width:1`); s.el('circle', { cx: X(sx), cy: Y(sz), r: 3.2, style: `fill:${col}` }); if (Math.abs(r) <= 3.2) s.el('circle', { cx: X(r), cy, r: 3, style: `fill:none;stroke:${col};stroke-width:1.5` }); };
      if (st.shape === 'pt') { const r = Math.hypot(st.a, st.b); ray(r, '#c0392b'); if (st.inv && r && !st.b) ray(1 / r, '#e08a1e'); /* for non-real z the point 1/z is not in this plane */ }
      else if (st.shape === 'circ') { ray(st.rho, '#c0392b'); ray(-st.rho, '#c0392b'); if (st.inv) { ray(1 / st.rho, '#e08a1e'); ray(-1 / st.rho, '#e08a1e'); } }
      else { ray(st.a, '#c0392b'); }
    } else if (M === 'fun') {
      s.txt(170, 12, T(STR.tF).replace('{p}', T(STR.pO[st.part])), 9, 'middle', 'var(--muted)', 600);
      if (st.hide) return;
      const n = 40, sz = 148 / n, x0 = 96, y0 = 18, F = FN[st.f], pi = st.part === 're' ? 0 : 1;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = F.f(-2 + (i + 0.5) / n * 4, 2 - (j + 0.5) / n * 4)[pi], t = Math.max(-1, Math.min(1, v / F.H));
        s.el('rect', { x: (x0 + i * sz).toFixed(2), y: (y0 + j * sz).toFixed(2), width: (sz + 0.3).toFixed(2), height: (sz + 0.3).toFixed(2), style: `fill:hsl(${t >= 0 ? 6 : 214},65%,${Math.round(92 - 45 * Math.abs(t))}%)` }); }
      const X = x => x0 + (x + 2) / 4 * 148, Y = y => y0 + (2 - y) / 4 * 148;
      line(X(-2), Y(0), X(2), Y(0), 'stroke:#555;opacity:0.6'); line(X(0), Y(-2), X(0), Y(2), 'stroke:#555;opacity:0.6');
      if (!st.hide) s.el('circle', { cx: X(st.x), cy: Y(st.y), r: 4, style: 'fill:none;stroke:#222;stroke-width:1.6' });
    } else {
      s.txt(170, 12, T(STR.tM), 9, 'middle', 'var(--muted)', 600);
      if (st.hide) return;
      const W = MW[st.view], nx = 84, ny = 64, w = 196, h = 148, x0 = 72, y0 = 18, sx = w / nx, sy = h / ny;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const px = W.x0 + (i + 0.5) / nx * (W.x1 - W.x0), py = W.y1 - (j + 0.5) / ny * (W.y1 - W.y0);
        const e = st.view === 'mand' ? escT(0, 0, px, py) : escT(px, py, st.cx, st.cy);
        s.el('rect', { x: (x0 + i * sx).toFixed(2), y: (y0 + j * sy).toFixed(2), width: (sx + 0.3).toFixed(2), height: (sy + 0.3).toFixed(2), style: e < 0 ? 'fill:#1d2230' : `fill:hsl(${Math.round(220 - 200 * Math.min(1, e / 30))},70%,${Math.round(30 + 50 * Math.min(1, e / 20))}%)` }); }
      const X = x => x0 + (x - W.x0) / (W.x1 - W.x0) * w, Y = y => y0 + (W.y1 - y) / (W.y1 - W.y0) * h, cl = (v, a, b) => Math.max(a, Math.min(b, v));
      if (st.hide) return;
      const o = orbit(st.cx, st.cy); let d = ''; o.pts.forEach((p, k) => { d += (k ? 'L' : 'M') + cl(X(p[0]), x0, x0 + w).toFixed(1) + ',' + cl(Y(p[1]), y0, y0 + h).toFixed(1); });
      s.el('path', { d, style: 'fill:none;stroke:#fff;stroke-width:0.8;opacity:0.85' });
      if (st.view === 'mand') s.el('circle', { cx: X(st.cx), cy: Y(st.cy), r: 3.5, style: 'fill:#e08a1e;stroke:#fff' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'a', 'b', 'n', 'turn', 'shape', 'rho', 'inv', 'f', 'part', 'lev', 'x', 'y', 'cx', 'cy', 'view'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { root: [V3(0.95, 1.2, 2.25), V3(0, 0.42, 0)], sphere: [V3(1.3, 1.25, 1.85), V3(0, 0.42, 0)], fun: [V3(1.5, 1.45, 2.15), V3(0, 0.42, 0)], fract: [V3(-0.25, 1.75, 1.75), V3(-0.3, 0.12, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.root[0], target: CAM.root[1], fov: 34, minDistance: 0.6, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const Gr = { root: new THREE.Group(), sphere: new THREE.Group(), fun: new THREE.Group(), fract: new THREE.Group() }; Object.values(Gr).forEach(g => scene.add(g));
  const dispose = g => { while (g.children.length) { const c = g.children.pop(); c.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); if (o.material) o.material.dispose(); }); } };
  const ball = (p, c, r = 0.018) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshStandardMaterial({ color: c })); m.position.copy(p); return m; };
  const polyl = (pts, c, op = 1) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: c, transparent: op < 1, opacity: op }));
  const plane = (g, S, Y, R, op = 1) => {
    const pl = new THREE.Mesh(new THREE.BoxGeometry(2 * (R + 0.6) * S, 0.012, 2 * (R + 0.6) * S), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9, transparent: op < 1, opacity: op, depthWrite: op === 1 })); pl.position.y = Y - 0.007; g.add(pl);
    const G = (a, b) => V3(a * S, Y, -b * S);
    for (let k = -R; k <= R; k++) { g.add(polyl([G(k, -R), G(k, R)], 0x9aa5a0, 0.5)); g.add(polyl([G(-R, k), G(R, k)], 0x9aa5a0, 0.5)); }
    g.add(arrow(G(-R - 0.5, 0), G(R + 0.6, 0), 0x4c5a55, 0.005), arrow(G(0, -R - 0.5), G(0, R + 0.6), 0x4c5a55, 0.005));
    const sRe = sprite('Re', '#4c5a55', 0.09); sRe.position.copy(G(R + 0.75, 0)).add(V3(0.03, 0.03, 0)); const sIm = sprite('Im', '#4c5a55', 0.09); sIm.position.copy(G(0, R + 0.75)).add(V3(0.05, 0.03, 0)); g.add(sRe, sIm);
    return G;
  };
  /* root */
  const RS = 0.15, RY = 0.2, HS = 0.19; const GR = plane(Gr.root, RS, RY, 4);
  { const t1 = sprite('1', '#4c5a55', 0.06); t1.position.copy(GR(1, 0)).add(V3(0, 0.025, 0.035)); Gr.root.add(t1); }
  const rDyn = new THREE.Group(); Gr.root.add(rDyn);
  const lRoot = bench.label(V3(0, 0, 0), { offset: V3(0, 0.06, 0), fixed: true }), lW = bench.label(V3(0, 0, 0), { offset: V3(0, 0.05, 0), fixed: true });
  /* sphere */
  const SS = 0.27, SY = 0.42; const GS = plane(Gr.sphere, SS, SY, 4, 0.55);
  const sph = new THREE.Mesh(new THREE.SphereGeometry(SS, 48, 32), new THREE.MeshStandardMaterial({ color: 0x9cc3e8, transparent: true, opacity: 0.45, roughness: 0.4, depthWrite: false })); sph.position.y = SY; Gr.sphere.add(sph);
  const eqR = new THREE.Mesh(new THREE.TorusGeometry(SS, 0.003, 6, 96), new THREE.MeshBasicMaterial({ color: 0x2f6fae })); eqR.rotation.x = Math.PI / 2; eqR.position.y = SY; Gr.sphere.add(eqR);
  const NP = V3(0, SY + SS, 0); Gr.sphere.add(ball(NP, 0x222222, 0.014)); { const sN = sprite('N', '#24302c', 0.08); sN.position.copy(NP).add(V3(0.04, 0.05, 0)); Gr.sphere.add(sN); }
  const sDyn = new THREE.Group(); Gr.sphere.add(sDyn);
  const SP = (x, y) => { const s = stereo(x, y); return V3(s[0] * SS, SY + s[2] * SS, -s[1] * SS); };
  /* fun */
  const FS = 0.3, FY = 0.06, FB = 0.5, FHt = 0.32; const GF = plane(Gr.fun, FS, FY, 2);
  const fn = 64, fGeo = new THREE.PlaneGeometry(4 * FS, 4 * FS, fn, fn); fGeo.rotateX(-Math.PI / 2); fGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(fGeo.attributes.position.count * 3), 3));
  const fMesh = new THREE.Mesh(fGeo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })); Gr.fun.add(fMesh);
  const fLev = new THREE.Group(); Gr.fun.add(fLev); const fDyn = new THREE.Group(); Gr.fun.add(fDyn);
  /* fract */
  const MS = 0.5, MY = 0.02, MH = 0.3, mn = 160; const mGeo = new THREE.PlaneGeometry(1, 1, mn, mn); mGeo.rotateX(-Math.PI / 2); mGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(mGeo.attributes.position.count * 3), 3));
  const mMesh = new THREE.Mesh(mGeo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); Gr.fract.add(mMesh);
  const mDyn = new THREE.Group(); Gr.fract.add(mDyn);
  let mode0 = '', k0 = '', mk0 = '', fk0 = '';
  const col = new THREE.Color();
  function buildFun(f, part) {
    const F = FN[f], pos = fGeo.attributes.position, c = fGeo.attributes.color, pi = part === 're' ? 0 : 1;
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / FS, y = -pos.getZ(i) / FS; let v = F.f(x, y)[pi]; if (!isFinite(v)) v = F.H; const t = Math.max(-1, Math.min(1, v / F.H));
      pos.setY(i, FB + t * FHt); col.setHSL(t >= 0 ? 0.017 : 0.595, 0.65, 0.88 - 0.42 * Math.abs(t)); c.setXYZ(i, col.r, col.g, col.b); }
    pos.needsUpdate = true; c.needsUpdate = true; fGeo.computeVertexNormals();
    dispose(fLev); const ng = 120, val = [];
    [0, 1].forEach(p => { const segs = [], L = F.lv;
      for (let i = 0; i <= ng; i++) { val[i] = []; for (let j = 0; j <= ng; j++) { const v = F.f(-2 + 4 * i / ng, -2 + 4 * j / ng)[p]; val[i][j] = isFinite(v) ? v : 1e9; } }
      for (let i = 0; i < ng; i++) for (let j = 0; j < ng; j++) {
        const q = [val[i][j], val[i + 1][j], val[i + 1][j + 1], val[i][j + 1]], lo = Math.min(...q), hi = Math.max(...q); if (hi - lo > 4 * F.H) continue;
        for (let k = Math.ceil(lo / L); k * L <= hi; k++) { const lv = k * L; if (Math.abs(lv) > F.H * 1.5) continue; const P = [];
          const cr = [[0, 1, [0, 0], [1, 0]], [1, 2, [1, 0], [1, 1]], [2, 3, [1, 1], [0, 1]], [3, 0, [0, 1], [0, 0]]];
          cr.forEach(([u, w, A, B]) => { const qa = q[u] - lv, qb = q[w] - lv; if ((qa < 0) !== (qb < 0)) { const s = qa / (qa - qb); P.push(GF(-2 + 4 * (i + A[0] + s * (B[0] - A[0])) / ng, -2 + 4 * (j + A[1] + s * (B[1] - A[1])) / ng).setY(FY + 0.003 + p * 0.001)); } });
          if (P.length >= 2) segs.push(P[0], P[1]); if (P.length === 4) segs.push(P[2], P[3]); } }
      if (segs.length) fLev.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(segs), new THREE.LineBasicMaterial({ color: p ? 0x2f6fae : 0xc0392b }))); });
  }
  function buildFract(view, cx, cy) {
    const W = MW[view], pos = mGeo.attributes.position, c = mGeo.attributes.color, wx = W.x1 - W.x0, sc = MS * 3 / Math.max(wx, W.y1 - W.y0);
    for (let i = 0; i < pos.count; i++) { const u = pos.getX(i) + 0.5, v = 0.5 - pos.getZ(i), px = W.x0 + u * wx, py = W.y0 + v * (W.y1 - W.y0);
      const e = view === 'mand' ? escT(0, 0, px, py) : escT(px, py, cx, cy);
      if (e < 0) { pos.setY(i, MY + MH); col.setRGB(0.11, 0.13, 0.19); } else { const t = Math.min(1, e / 30); pos.setY(i, MY + MH * Math.sqrt(Math.min(1, e / 40)) * 0.85); col.setHSL((220 - 200 * t) / 360, 0.7, 0.3 + 0.5 * Math.min(1, e / 20)); }
      c.setXYZ(i, col.r, col.g, col.b); }
    pos.needsUpdate = true; c.needsUpdate = true; mGeo.computeVertexNormals();
    mMesh.scale.set(wx * sc, 1, (W.y1 - W.y0) * sc); mMesh.position.x = (W.x0 + wx / 2) * sc;
    return sc;
  }
  let msc = 1, labW = false, labR = false;
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(Gr).forEach(k => { Gr[k].visible = k === M; });
    lW.show(M === 'root' && labW); lRoot.show(M === 'root' && labR);
    const key = JSON.stringify([M, st.a, st.b, st.n, st.turn, st.shape, st.rho, st.inv, st.f, st.part, st.lev, st.x, st.y, st.cx, st.cy, st.view, st.hide]); if (key === k0) return; k0 = key;
    if (M === 'root') {
      dispose(rDyn); labW = labR = false; if (st.a || st.b) {
        const n = st.n, m = Math.hypot(st.a, st.b), g = Math.atan2(st.b, st.a), rr = Math.pow(m, 1 / n);
        // Riemann surface of the n-th root: angle θ ∈ [0, 2πn) ↦ height HS·θ/2π, radius 0.3 … 4
        const nt = 48 * n, nr = 10, geo = new THREE.BufferGeometry(), P = [], C = [], I = [];
        for (let i = 0; i <= nt; i++) for (let j = 0; j <= nr; j++) { const th = TAU * n * i / nt, r = 0.25 + Math.max(2.4, Math.hypot(st.a, st.b) + 0.4) * j / nr; const p = GR(r * Math.cos(th), r * Math.sin(th)); p.y += 0.02 + HS * th / TAU; P.push(p.x, p.y, p.z); col.setHSL(((th / TAU) % n) / n * 0.8, 0.55, 0.62); C.push(col.r, col.g, col.b); }
        for (let i = 0; i < nt; i++) for (let j = 0; j < nr; j++) { const a = i * (nr + 1) + j, b = a + nr + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
        geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); geo.setIndex(I); geo.computeVertexNormals();
        rDyn.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.55, depthWrite: false })));
        // seam: the top sheet joins the bottom one again
        const seam = [GR(0.25, 0).setY(RY + 0.02 + HS * n), GR(0.25, 0).setY(RY + 0.02), GR(0.25 + Math.max(2.4, m + 0.4), 0).setY(RY + 0.02), GR(0.25 + Math.max(2.4, m + 0.4), 0).setY(RY + 0.02 + HS * n)];
        rDyn.add(polyl([seam[0], seam[1]], 0x7b8580, 0.8), polyl([seam[3], seam[2]], 0x7b8580, 0.8));
        // roots
        const R = roots(st.a, st.b, n); if (!st.hide) { R.forEach(p => rDyn.add(ball(GR(p[0], p[1]).add(V3(0, 0.01, 0)), 0x7b4fb3, 0.016))); const ring = []; for (let k = 0; k <= 96; k++) ring.push(GR(rr * Math.cos(TAU * k / 96), rr * Math.sin(TAU * k / 96)).add(V3(0, 0.004, 0))); rDyn.add(polyl(ring, 0x7b4fb3, 0.7)); }
        const wp = GR(Math.max(-4.4, Math.min(4.4, st.a)), Math.max(-4.4, Math.min(4.4, st.b))); rDyn.add(ball(wp.clone().add(V3(0, 0.01, 0)), 0xc0392b, 0.018)); lW.retarget(wp); lW.text = 'w';
        // probe walking round |z| = |w| on the surface, and the root it carries along
        const tr = [], th1 = g + TAU * st.turn, ht = th => { let a = th; while (a < 0) a += TAU * n; return HS * ((a / TAU) % n); };
        for (let k = 0; k <= 160; k++) { const th = g + (th1 - g) * k / 160; const p = GR(m * Math.cos(th), m * Math.sin(th)); p.y += 0.022 + ht(th); tr.push(p); }
        if (st.turn > 0) rDyn.add(polyl(tr, 0xe08a1e)); const pp = tr[tr.length - 1]; rDyn.add(ball(pp, 0xe08a1e, 0.016)); rDyn.add(polyl([pp, GR(m * Math.cos(th1), m * Math.sin(th1)).add(V3(0, 0.006, 0))], 0xe08a1e, 0.6));
        if (!st.hide) { const fr = GR(rr * Math.cos(th1 / n), rr * Math.sin(th1 / n)).add(V3(0, 0.012, 0)); const rg = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.005, 8, 32), new THREE.MeshBasicMaterial({ color: 0xe08a1e })); rg.rotation.x = Math.PI / 2; rg.position.copy(fr); rDyn.add(rg); lRoot.retarget(fr); lRoot.text = 'ⁿ√w'; labR = true; }
        labW = true;
      }
      lW.show(labW); lRoot.show(labR);
    } else if (M === 'sphere') {
      dispose(sDyn); if (st.hide) return;
      const RED = 0xc0392b, OR = 0xe08a1e;
      const curve = (fz, a0, a1, nn, c) => { const P = [], Q = []; for (let k = 0; k <= nn; k++) { const z = fz(a0 + (a1 - a0) * k / nn); Q.push(SP(z[0], z[1])); if (Math.abs(z[0]) <= 4.6 && Math.abs(z[1]) <= 4.6) P.push(GS(z[0], z[1]).add(V3(0, 0.004, 0))); } sDyn.add(polyl(Q, c)); if (P.length > 1) sDyn.add(polyl(P, c)); };
      const ptRay = (x, y, c) => { const q = SP(x, y), z = GS(x, y); const far = Math.abs(x) > 4.6 || Math.abs(y) > 4.6; sDyn.add(ball(q, c, 0.016)); sDyn.add(polyl([NP, far ? NP.clone().lerp(q, 1.6) : z], c, 0.7)); if (!far) sDyn.add(ball(z.add(V3(0, 0.006, 0)), c, 0.016)); };
      if (st.shape === 'pt') { ptRay(st.a, st.b, RED); if (st.inv && (st.a || st.b)) { const i = cinv(st.a, st.b); ptRay(i[0], i[1], OR); } }
      else if (st.shape === 'circ') { curve(t => [st.rho * Math.cos(t), st.rho * Math.sin(t)], 0, TAU, 120, RED); if (st.inv) curve(t => [Math.cos(t) / st.rho, -Math.sin(t) / st.rho], 0, TAU, 120, OR); }
      else { curve(t => [st.a, Math.tan(t)], -Math.PI / 2 + 0.002, Math.PI / 2 - 0.002, 400, RED); if (st.inv) { if (st.a) curve(t => [1 / (2 * st.a) + Math.cos(t) / (2 * Math.abs(st.a)), Math.sin(t) / (2 * Math.abs(st.a))], 0, TAU, 160, OR); else curve(t => [0, -Math.tan(t)], -Math.PI / 2 + 0.002, Math.PI / 2 - 0.002, 400, OR); } }
    } else if (M === 'fun') {
      const fk = st.f + st.part; if (fk !== fk0) { fk0 = fk; buildFun(st.f, st.part); }
      fMesh.visible = !st.hide; fLev.visible = st.lev && !st.hide; dispose(fDyn); if (st.hide) return;
      const F = FN[st.f]; if (st.f === 'inv' && !st.x && !st.y) return;
      const v = F.f(st.x, st.y)[st.part === 're' ? 0 : 1], t = Math.max(-1, Math.min(1, v / F.H)), top = GF(st.x, st.y).setY(FB + t * FHt), bot = GF(st.x, st.y).setY(FY + 0.004);
      fDyn.add(ball(top, 0x222222, 0.016), polyl([top, bot], 0x222222, 0.6), ball(bot, 0x222222, 0.012));
      const d = F.d(st.x, st.y); if (Math.hypot(d[0], d[1]) > 1e-9) { const L = 0.12;
        // tangent of the Re-level line ⟂ grad Re f = (p, −q); tangent of the Im-level line ⟂ grad Im f = (q, p) (world z = −y)
        const tRe = V3(d[1], 0, -d[0]).normalize(), tIm = V3(d[0], 0, d[1]).normalize();
        fDyn.add(polyl([bot.clone().addScaledVector(tRe, -L).setY(FY + 0.008), bot.clone().addScaledVector(tRe, L).setY(FY + 0.008)], 0xc0392b), polyl([bot.clone().addScaledVector(tIm, -L).setY(FY + 0.008), bot.clone().addScaledVector(tIm, L).setY(FY + 0.008)], 0x2f6fae)); }
    } else {
      const mk = st.view === 'mand' ? 'mand' : `julia:${st.cx}:${st.cy}`; if (mk !== mk0) { mk0 = mk; msc = buildFract(st.view, st.cx, st.cy); }
      mMesh.visible = !st.hide; dispose(mDyn); if (st.hide) return;
      const P = (x, y) => V3(x * msc, MY + MH + 0.03, -y * msc), o = orbit(st.cx, st.cy), W = MW[st.view], inside = p => p[0] >= W.x0 && p[0] <= W.x1 && p[1] >= W.y0 && p[1] <= W.y1;
      if (st.view === 'mand') { const c = V3(st.cx * msc, 0, -st.cy * msc); mDyn.add(polyl([c.clone().setY(MY), c.clone().setY(MY + MH + 0.1)], 0xe08a1e), ball(c.clone().setY(MY + MH + 0.1), 0xe08a1e, 0.016)); }
      const pts = []; for (const p of o.pts) { if (!inside(p)) break; pts.push(P(p[0], p[1])); } if (pts.length > 1) mDyn.add(polyl(pts, 0xffffff, 0.9)); pts.slice(0, 12).forEach(p => mDyn.add(ball(p, 0xffffff, 0.007)));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.riemann3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
