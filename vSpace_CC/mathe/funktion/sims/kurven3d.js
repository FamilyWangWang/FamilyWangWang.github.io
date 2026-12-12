/* Funktionen – Funktionenscharen, Umkehrfunktion, logarithmische Spirale, Polarkurven (ES module).
   mode 'schar': f_a(x) = x³ − a·x for a = −3 … 3 (step 0.5) as a surface over the (x, a) plane; the slice at the chosen a
       is the graph. Extrema for a > 0 at x = ±√(a/3); toggle 'ort' shows the locus of the extrema y = −2x³.
   mode 'umkehr': fn 'lin' f(x) = 2x + 1, 'exp' f(x) = eˣ, 'quad' f(x) = x² (x ≥ 0). The graph lies on a glass sheet that
       turns about the line y = x by m · 180° (m = 0 … 1, step 0.1); at m = 1 it shows the inverse function.
       Point P(p | f(p)), p = −2 … 1.5 (step 0.5), and its mirror image P'(f(p) | p).
   mode 'log': logarithmic spiral r = e^(bθ), b = 0.05 … 0.35 (step 0.005), drawn for r between 0.02 and 1. A copy shrunk by
       z = 0.1 … 1 (step 0.01) is shown in red; the marked point sits pt = 0 … 720° (step 30) inwards from the outer end.
   mode 'polar': kind 'herz' r = 1 + cos θ (scaled ½), 'archi' r = θ/(4π), 'rose' r = cos(kθ), k = 1 … 7; the curve is
       drawn for θ from 0 to th = 0 … 720° (step 15); an arm of length |r| turns on the table.
   apply(cfg) keys: mode, a, ort, fn, m, p, b, pt, z, kind, k, th, hide, reset, locked
   seen: 's:<a>:<ort 0/1>' · 'u:<fn>:<m>:<p>' · 'l:<b>:<z>:<pt>' · 'r:<kind>:<k>:<th>'
   Registers window.Sims.kurven3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
const sg = (x, d) => (x < -0.5 * Math.pow(10, -d) ? '−' : '') + N(Math.abs(x), d);
const nice = x => Math.abs(x - Math.round(x)) < 1e-9 ? sg(x, 0) : Math.abs(2 * x - Math.round(2 * x)) < 1e-9 ? sg(x, 1) : sg(x, 2);
const nA = x => N(Math.abs(x), Number.isInteger(x) ? 0 : 1), sA = x => (x < 0 ? '−' : '') + nA(x);
const STR = {
  a: L3('Parameter a', '参数 a', 'Parameter a'), ort: L3('Ortskurve der Extrempunkte', '极值点的轨迹', 'Locus of the extreme points'),
  fn: L3('Funktion', '函数', 'Function'), fnO: { lin: L3('2x + 1', '2x + 1', '2x + 1'), exp: L3('eˣ', 'eˣ', 'eˣ'), quad: L3('x² (x ≥ 0)', 'x²（x ≥ 0）', 'x² (x ≥ 0)') },
  m: L3('Drehung um y = x (Anteil von 180°)', '绕 y = x 旋转（180° 的比例）', 'Turn about y = x (fraction of 180°)'), p: L3('Punkt P: x-Wert', '点 P 的 x 值', 'Point P: x-value'),
  b: L3('Wachstumsparameter b', '增长参数 b', 'Growth parameter b'), pt: L3('Punkt: Winkel von außen (Grad)', '点：从外端起的角度（度）', 'Point: angle from the outer end (degrees)'), z: L3('Kopie verkleinern mit Faktor', '副本缩小倍数', 'Shrink a copy by the factor'),
  kind: L3('Kurve', '曲线', 'Curve'), kindO: { herz: L3('Kardioide', '心形线', 'cardioid'), archi: L3('archimedische Spirale', '阿基米德螺线', 'Archimedean spiral'), rose: L3('Rosenkurve', '玫瑰线', 'rose curve') },
  k: L3('k in r = cos(kθ)', 'r = cos(kθ) 中的 k', 'k in r = cos(kθ)'), th: L3('θ läuft bis (Grad)', 'θ 走到（度）', 'θ runs up to (degrees)'),
  roS2: L3('a = {a}: f(x) = x³ {s} · zwei Extrempunkte: Hochpunkt H({hx} | {hy}), Tiefpunkt T({tx} | {ty})', 'a = {a}：f(x) = x³ {s} · 两个极值点：极大值点 H({hx} | {hy})，极小值点 T({tx} | {ty})', 'a = {a}: f(x) = x³ {s} · two extreme points: maximum H({hx} | {hy}), minimum T({tx} | {ty})'),
  roS0: L3('a = 0: f(x) = x³ · keine Extrempunkte, im Ursprung ein Sattelpunkt', 'a = 0：f(x) = x³ · 没有极值点，原点处是鞍点', 'a = 0: f(x) = x³ · no extreme points, a saddle point at the origin'),
  roSn: L3('a = {a}: f(x) = x³ {s} · keine Extrempunkte, der Graph steigt überall', 'a = {a}：f(x) = x³ {s} · 没有极值点，图像处处上升', 'a = {a}: f(x) = x³ {s} · no extreme points, the graph rises everywhere'),
  roU: L3('f(x) = {f} · P({px} | {py}) → Spiegelbild P\'({py} | {px}) · Drehung {d}° · {inv}', 'f(x) = {f} · P({px} | {py}) → 镜像 P\'({py} | {px}) · 旋转 {d}° · {inv}', 'f(x) = {f} · P({px} | {py}) → mirror image P\'({py} | {px}) · turn {d}° · {inv}'),
  roUq: L3('f(x) = x² nur für x ≥ 0 · x = {px} liegt nicht im Definitionsbereich (dieser Ast würde die Umkehrung mehrdeutig machen) · Drehung {d}°', 'f(x) = x² 仅当 x ≥ 0 · x = {px} 不在定义域内（这一支会使反函数不唯一）· 旋转 {d}°', 'f(x) = x² only for x ≥ 0 · x = {px} is not in the domain (this branch would make the inverse ambiguous) · turn {d}°'),
  invO: { lin: L3('Umkehrfunktion f⁻¹(x) = (x − 1)/2', '反函数 f⁻¹(x) = (x − 1)/2', 'inverse function f⁻¹(x) = (x − 1)/2'), exp: L3('Umkehrfunktion f⁻¹(x) = ln x', '反函数 f⁻¹(x) = ln x', 'inverse function f⁻¹(x) = ln x'), quad: L3('Umkehrfunktion f⁻¹(x) = √x', '反函数 f⁻¹(x) = √x', 'inverse function f⁻¹(x) = √x') },
  onLine: L3('P liegt auf y = x und ist sein eigenes Spiegelbild', 'P 在 y = x 上，是它自己的镜像', 'P lies on y = x and is its own mirror image'),
  roL: L3('r = e^({b}·θ) · Faktor pro Umdrehung e^(2πb) = {f} · Winkel zwischen Radius und Tangente {w}°{c}', 'r = e^({b}·θ) · 每转一圈的倍数 e^(2πb) = {f} · 半径与切线的夹角 {w}°{c}', 'r = e^({b}·θ) · factor per turn e^(2πb) = {f} · angle between radius and tangent {w}°{c}'),
  copy: L3(' · Kopie mit Faktor {z} verkleinert = um {d}° gedreht', ' · 副本缩小为 {z} 倍 = 旋转 {d}°', ' · copy shrunk by the factor {z} = turned by {d}°'),
  roP: L3('{c} · θ von 0° bis {t}° · {x}', '{c} · θ 从 0° 到 {t}° · {x}', '{c} · θ from 0° to {t}° · {x}'),
  herzX: L3('r = 1 + cos θ', 'r = 1 + cos θ', 'r = 1 + cos θ'), archiX: L3('r wächst gleichmäßig mit θ: Windungsabstand konstant', 'r 随 θ 均匀增长：圈距不变', 'r grows evenly with θ: constant distance between turns'),
  roseX: L3('r = cos({k}θ) · momentan r = {r}{neg}', 'r = cos({k}θ) · 此刻 r = {r}{neg}', 'r = cos({k}θ) · currently r = {r}{neg}'), neg: L3(' (negativ: der Punkt liegt gegenüber)', '（为负：点位于反方向）', ' (negative: the point lies opposite)'),
  tS: L3('Graph von f_a', 'f_a 的图像', 'Graph of f_a'), tU: L3('Graph und Spiegelbild', '图像与镜像', 'Graph and mirror image'), tL: L3('Logarithmische Spirale', '对数螺线', 'Logarithmic spiral'), tP: L3('Polarkurve', '极坐标曲线', 'Polar curve'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- maths ---------- */
export const fa = (a, x) => x * x * x - a * x;
export const FN = { lin: x => 2 * x + 1, exp: x => Math.exp(x), quad: x => x * x };
export const rPolar = (kind, k, t) => kind === 'herz' ? 0.5 * (1 + Math.cos(t)) : kind === 'archi' ? t / (4 * Math.PI) : Math.cos(k * t);
const thMin = b => Math.log(0.02) / b;
const key = (...a) => a.join(':');

function makeFlat(init) {
  const st = Object.assign({ mode: 'schar', a: 3, ort: false, fn: 'lin', m: 0, p: 1, b: 0.175, pt: 0, z: 1, kind: 'herz', k: 3, th: 360, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.a = sl('a', -3, 3, 0.5, v => sA(v)); ctl.ort = Controls.toggle({ label: () => T(STR.ort), value: st.ort, onChange: guard('ort', v => { st.ort = !!v; }) });
    ctl.fn = seg('fn', ['lin', 'exp', 'quad']); ctl.m = sl('m', 0, 1, 0.1, v => N(v, 1)); ctl.p = sl('p', -2, 1.5, 0.5, v => sg(v, 1));
    ctl.b = sl('b', 0.05, 0.35, 0.005, v => N(v, 3)); ctl.z = sl('z', 0.1, 1, 0.01, v => N(v, 2)); ctl.pt = sl('pt', 0, 720, 30, v => N(v, 0) + '°');
    ctl.kind = seg('kind', ['herz', 'archi', 'rose']); ctl.k = sl('k', 1, 7, 1, v => N(v, 0)); ctl.th = sl('th', 0, 720, 15, v => N(v, 0) + '°');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ schar: ['a', 'ort'], umkehr: ['fn', 'm', 'p'], log: ['b', 'z', 'pt'], polar: st.kind === 'rose' ? ['kind', 'k', 'th'] : ['kind', 'th'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'schar') { see(key('s', st.a, st.ort ? 1 : 0)); const a = st.a, s = a === 0 ? '' : (a > 0 ? '− ' : '+ ') + nA(a) + 'x';
      if (a > 0) { const x = Math.sqrt(a / 3); ro = T(STR.roS2).replace('{a}', nA(a)).replace('{s}', s).replace('{hx}', sg(-x, 2)).replace('{hy}', sg(fa(a, -x), 2)).replace('{tx}', sg(x, 2)).replace('{ty}', sg(fa(a, x), 2)); }
      else ro = a === 0 ? T(STR.roS0) : T(STR.roSn).replace('{a}', sA(a)).replace('{s}', s); }
    else if (M === 'umkehr') { see(key('u', st.fn, st.m, st.p)); const d = N(st.m * 180, 0);
      if (st.fn === 'quad' && st.p < 0) ro = T(STR.roUq).replace('{px}', nice(st.p)).replace('{d}', d);
      else { const y = FN[st.fn](st.p), on = Math.abs(y - st.p) < 1e-9;
        ro = T(STR.roU).replace('{f}', T(STR.fnO[st.fn])).replace(/\{px\}/g, nice(st.p)).replace(/\{py\}/g, nice(y)).replace('{d}', d).replace('{inv}', on ? T(STR.onLine) : st.m === 1 ? T(STR.invO[st.fn]) : '…'); } }
    else if (M === 'log') { see(key('l', st.b, st.z, st.pt)); const b = st.b;
      ro = T(STR.roL).replace('{b}', N(b, 3)).replace('{f}', N(Math.exp(2 * Math.PI * b), 2)).replace('{w}', N(Math.atan(1 / b) / R, 1)).replace('{c}', st.z < 1 ? T(STR.copy).replace('{z}', N(st.z, 2)).replace('{d}', N(-Math.log(st.z) / b / R, 0)) : ''); }
    else { see(key('r', st.kind, st.k, st.th)); const t = st.th * R, r = rPolar(st.kind, st.k, t);
      const x = st.kind === 'herz' ? T(STR.herzX) : st.kind === 'archi' ? T(STR.archiX) : T(STR.roseX).replace('{k}', N(st.k, 0)).replace('{r}', sg(r, 2)).replace('{neg}', r < -0.005 ? T(STR.neg) : '');
      ro = T(STR.roP).replace('{c}', T(STR.kindO[st.kind])).replace('{t}', N(st.th, 0)).replace('{x}', x); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => { if (pts.length > 1) s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style: 'fill:none;' + style }); };
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const title = k => tx(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const dot = (x, y, c, r = 3) => s.el('circle', { cx: x, cy: y, r, style: 'fill:' + c });
    const axes = (X, Y, x0, x1, y0, y1) => { line(X(x0), Y(0), X(x1), Y(0), 'stroke:var(--muted);stroke-width:0.6'); line(X(0), Y(y0), X(0), Y(y1), 'stroke:var(--muted);stroke-width:0.6'); };
    if (M === 'schar') {
      title('tS'); const X = x => 170 + x * 55, Y = y => 92 - y * 14; axes(X, Y, -2.5, 2.5, -5, 5);
      const seg = []; let cur = [];
      for (let x = -2.5; x <= 2.5001; x += 0.02) { const y = fa(st.a, x); if (Math.abs(y) <= 5.3) cur.push([X(x), Y(y)]); else if (cur.length) { seg.push(cur); cur = []; } } if (cur.length) seg.push(cur);
      seg.forEach(c => path(c, 'stroke:#b8862b;stroke-width:2'));
      if (st.ort && !st.hide) { const o = []; for (let x = -1.35; x <= 1.3501; x += 0.02) o.push([X(x), Y(-2 * x * x * x)]); path(o, 'stroke:#2f6fae;stroke-width:1.3;stroke-dasharray:4 3'); }
      if (!st.hide && st.a > 0) { const x = Math.sqrt(st.a / 3); dot(X(-x), Y(fa(st.a, -x)), '#c0392b'); dot(X(x), Y(fa(st.a, x)), '#c0392b'); }
      if (!st.hide && st.a === 0) dot(X(0), Y(0), '#2f8f5b');
    } else if (M === 'umkehr') {
      title('tU'); const X = x => 120 + x * 26, Y = y => 118 - y * 20; axes(X, Y, -3, 5, -2.5, 5);
      line(X(-2.5), Y(-2.5), X(5), Y(5), 'stroke:var(--muted);stroke-width:0.6;stroke-dasharray:3 2'); tx(X(5) - 2, Y(5) + 10, 'y = x', 7, 'end');
      const f = FN[st.fn], g = [], h = [], lo = st.fn === 'quad' ? 0 : -3;
      for (let x = lo; x <= 5.0001; x += 0.02) { const y = f(x); if (y >= -2.5 && y <= 5) { g.push([X(x), Y(y)]); if (y >= -3 && x >= -2.5) h.push([X(y), Y(x)]); } }
      if (!st.hide) path(g, 'stroke:#b8862b;stroke-width:2');
      if (st.fn === 'quad' && !st.hide) { const gl = []; for (let x = -2.2; x <= 0; x += 0.02) gl.push([X(x), Y(x * x)]); path(gl, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:2 2'); }
      if (!st.hide && st.m === 1) path(h, 'stroke:#2f6fae;stroke-width:2');
      if (!st.hide && !(st.fn === 'quad' && st.p < 0)) { const y = f(st.p); dot(X(st.p), Y(y), '#c0392b'); if (st.m === 1) { dot(X(y), Y(st.p), '#2f6fae'); line(X(st.p), Y(y), X(y), Y(st.p), 'stroke:#c0392b;stroke-width:0.6;stroke-dasharray:2 2'); } }
    } else if (M === 'log') {
      title('tL'); const cx = 170, cy = 92, S = 70, b = st.b, t0 = thMin(b);
      const sp = (zz, style) => { const a = []; for (let t = t0; t <= 0.0001; t += 0.03) { const r = Math.exp(b * t); a.push([cx + S * zz * r * Math.cos(t), cy - S * zz * r * Math.sin(t)]); } path(a, style); };
      sp(1, 'stroke:#b8862b;stroke-width:2');
      if (!st.hide && st.z < 1) sp(st.z, 'stroke:#c0392b;stroke-width:1.2;stroke-dasharray:4 2');
      if (!st.hide) { const t = -st.pt * R, r = Math.exp(b * t), px = cx + S * r * Math.cos(t), py = cy - S * r * Math.sin(t);
        line(cx, cy, px, py, 'stroke:#2f6fae;stroke-width:1');
        const dx = b * Math.cos(t) - Math.sin(t), dy = b * Math.sin(t) + Math.cos(t), n = Math.hypot(dx, dy), Lt = 22;
        line(px - Lt * dx / n, py + Lt * dy / n, px + Lt * dx / n, py - Lt * dy / n, 'stroke:#2f8f5b;stroke-width:1.2'); dot(px, py, '#c0392b'); }
    } else {
      title('tP'); const cx = 170, cy = 92, S = st.kind === 'rose' ? 66 : 62; line(cx - 80, cy, cx + 80, cy, 'stroke:var(--muted);stroke-width:0.6'); line(cx, cy - 76, cx, cy + 76, 'stroke:var(--muted);stroke-width:0.6');
      const a = []; for (let d = 0; d <= st.th + 0.001; d += 1) { const t = d * R, r = rPolar(st.kind, st.k, t); a.push([cx + S * r * Math.cos(t), cy - S * r * Math.sin(t)]); }
      if (!st.hide) path(a, 'stroke:#b8862b;stroke-width:1.8');
      if (!st.hide) { const t = st.th * R, r = rPolar(st.kind, st.k, t); line(cx, cy, cx + S * r * Math.cos(t), cy - S * r * Math.sin(t), `stroke:${r < 0 ? '#c0392b' : '#2f6fae'};stroke-width:1.2`); dot(cx + S * r * Math.cos(t), cy - S * r * Math.sin(t), '#c0392b'); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'a', 'ort', 'fn', 'm', 'p', 'b', 'pt', 'z', 'kind', 'k', 'th'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { schar: [V(0.9, 1.25, 1.35), V(0, 0.4, 0)], umkehr: [V(0, 1.5, 1.0), V(0.05, 0.25, 0)], log: [V(0, 1.45, 0.95), V(0, 0.15, 0)], polar: [V(0, 1.5, 1.0), V(0, 0.15, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.schar[0], target: CAM.schar[1], fov: 38, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const tube = (pts, r, color, parent = dyn) => { if (pts.length < 2) return; const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.min(600, pts.length * 2), r, 8, false), mat(color)); parent.add(m); return m; };
  const ball = (p, r, color, parent = dyn) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat(color)); m.position.copy(p); parent.add(m); return m; };
  const board = (w, d, y = 0.02, color = 0xf4f1ea) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, d), mat(color)); b.position.y = y - 0.01; dyn.add(b); return b; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.a, st.ort, st.fn, st.m, st.p, st.b, st.pt, st.z, st.kind, st.k, st.th, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'schar') {
      const sx = 0.3, sa = 0.12, sy = 0.04, Y0 = 0.42, P = (x, a, y) => V(x * sx, Y0 + Math.max(-8, Math.min(8, y)) * sy, -a * sa);
      const nx = 60, na = 30, g = new THREE.PlaneGeometry(1, 1, nx, na), pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) { const u = pos.getX(i) + 0.5, v = pos.getY(i) + 0.5, x = -2 + 4 * u, a = -3 + 6 * v; const p = P(x, a, fa(a, x)); pos.setXYZ(i, p.x, p.y, p.z); }
      g.computeVertexNormals(); dyn.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xe9d7ae, roughness: 0.7, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })));
      const wf = new THREE.LineSegments(new THREE.WireframeGeometry(g), new THREE.LineBasicMaterial({ color: 0xb8862b, transparent: true, opacity: 0.18 })); dyn.add(wf);
      const sl = []; for (let x = -2; x <= 2.0001; x += 0.02) { const y = fa(st.a, x); if (Math.abs(y) <= 8) sl.push(P(x, st.a, y)); } tube(sl, 0.008, 0xb8862b);
      const fr = new THREE.Mesh(new THREE.PlaneGeometry(4 * sx, 16 * sy), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false })); fr.position.set(0, Y0, -st.a * sa); dyn.add(fr);
      const st2 = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, Y0, 8), mat(0x888888)); st2.position.set(0, Y0 / 2, 0); dyn.add(st2);
      label(0, V(2 * sx + 0.06, Y0, -st.a * sa), 'a = ' + sA(st.a)); label(1, V(0, Y0, 3 * sa + 0.06), 'a = −3'); label(2, V(0, Y0, -3 * sa - 0.06), 'a = 3');
      if (!st.hide && st.a > 0) { const x = Math.sqrt(st.a / 3); ball(P(-x, st.a, fa(st.a, -x)), 0.018, 0xc0392b); ball(P(x, st.a, fa(st.a, x)), 0.018, 0xc0392b); }
      if (!st.hide && st.ort) { const o = []; for (let x = -1; x <= 1.0001; x += 0.02) o.push(P(x, 3 * x * x, -2 * x * x * x)); tube(o, 0.007, 0x2f6fae); }
    } else if (M === 'umkehr') {
      const s = 0.1, P = (x, y, h = 0.03) => V((x - 1) * s, h, -(y - 1) * s);
      board(0.95, 0.95, 0.02); const gridM = new THREE.LineBasicMaterial({ color: 0xbfb8a8 }), gp = [];
      for (let i = -3; i <= 5; i++) { gp.push(P(i, -3, 0.021), P(i, 5, 0.021), P(-3, i, 0.021), P(5, i, 0.021)); }
      dyn.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(gp), gridM));
      tube([P(-3, 0, 0.024), P(5, 0, 0.024)], 0.003, 0x555555); tube([P(0, -3, 0.024), P(0, 5, 0.024)], 0.003, 0x555555);
      const dl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([P(-3, -3, 0.025), P(5, 5, 0.025)]), new THREE.LineDashedMaterial({ color: 0x777777, dashSize: 0.02, gapSize: 0.015 })); dl.computeLineDistances(); dyn.add(dl);
      label(0, P(5, 5, 0.03), 'y = x');
      const sheet = new THREE.Group(); dyn.add(sheet); const f = FN[st.fn], g = [], lo = st.fn === 'quad' ? 0 : -3;
      for (let x = lo; x <= 5.0001; x += 0.02) { const y = f(x); if (y >= -3 && y <= 5) g.push(P(x, y, 0.06)); }
      if (!st.hide) tube(g, 0.007, 0xb8862b, sheet);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.004, 0.8), new THREE.MeshPhysicalMaterial({ color: 0xdfeef5, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false })); glass.position.set(P(1, 1).x, 0.058, P(1, 1).z); sheet.add(glass);
      if (!st.hide && !(st.fn === 'quad' && st.p < 0)) ball(P(st.p, f(st.p), 0.06), 0.014, 0xc0392b, sheet);
      const axis = new THREE.Vector3(1, 0, -1).normalize(), piv = P(1, 1, 0.06);
      sheet.children.forEach(c => c.position.sub(piv)); sheet.position.copy(piv); sheet.quaternion.setFromAxisAngle(axis, st.m * Math.PI);
      if (st.m > 0 && st.m < 1) sheet.position.y += 0.05 * Math.sin(st.m * Math.PI) * 4;
    } else if (M === 'log') {
      const b = st.b, t0 = thMin(b), S = 0.42, Y0 = 0.08, q = 1 - Math.exp(-2 * Math.PI * b), pts = [];
      for (let t = t0; t <= 0.0001; t += 0.04) { const r = Math.exp(b * t); pts.push(V(S * r * Math.cos(t), Y0, -S * r * Math.sin(t))); }
      const n = pts.length - 1, gp = [], idx = [], seg = 12;
      for (let i = 0; i <= n; i++) { const t = t0 + 0.04 * i, r = Math.exp(b * t), c = pts[i], rr = Math.max(0.002, 0.45 * S * r * q);
        let tx = b * Math.cos(t) - Math.sin(t), tz = -(b * Math.sin(t) + Math.cos(t)); const l = Math.hypot(tx, tz); tx /= l; tz /= l; const nx = tz, nz = -tx;
        for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI; gp.push(c.x + rr * Math.cos(a) * nx, c.y + rr * Math.sin(a), c.z + rr * Math.cos(a) * nz); } }
      for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const A = i * (seg + 1) + j, B = A + seg + 1; idx.push(A, B, A + 1, B, B + 1, A + 1); }
      const sg3 = new THREE.BufferGeometry(); sg3.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); sg3.setIndex(idx); sg3.computeVertexNormals();
      dyn.add(new THREE.Mesh(sg3, new THREE.MeshStandardMaterial({ color: 0xe8c9a0, roughness: 0.5, side: THREE.DoubleSide })));
      const ridge = t => Y0 + Math.max(0.002, 0.45 * S * Math.exp(b * t) * q) + 0.004; tube(pts.map((p, i) => V(p.x, ridge(t0 + 0.04 * i), p.z)), 0.003, 0x8a5a2b);
      if (!st.hide && st.z < 1) tube(pts.map((p, i) => V(p.x * st.z, Y0 + Math.max(0.002, 0.45 * S * st.z * Math.exp(b * (t0 + 0.04 * i)) * q) + 0.009, p.z * st.z)), 0.0045, 0xc0392b);
      if (!st.hide) { const t = -st.pt * R, r = Math.exp(b * t), h = ridge(t) + 0.008, P0 = V(S * r * Math.cos(t), h, -S * r * Math.sin(t)); ball(P0, 0.012, 0xc0392b);
        tube([V(0, h, 0), P0], 0.003, 0x2f6fae);
        const d = V(b * Math.cos(t) - Math.sin(t), 0, -(b * Math.sin(t) + Math.cos(t))).normalize().multiplyScalar(0.12); tube([P0.clone().sub(d), P0.clone().add(d)], 0.003, 0x2f8f5b); }
    } else {
      board(0.95, 0.95, 0.02); const S = st.kind === 'rose' ? 0.4 : 0.38, Y0 = 0.04, P = (r, t) => V(S * r * Math.cos(t), Y0, -S * r * Math.sin(t));
      tube([V(-0.45, Y0 - 0.01, 0), V(0.45, Y0 - 0.01, 0)], 0.002, 0x888888); tube([V(0, Y0 - 0.01, -0.45), V(0, Y0 - 0.01, 0.45)], 0.002, 0x888888);
      if (!st.hide) { const a = []; for (let d = 0; d <= st.th + 0.001; d += 1) { const t = d * R; a.push(P(rPolar(st.kind, st.k, t), t)); } if (a.length > 2) tube(a, 0.005, 0xb8862b);
        const t = st.th * R, r = rPolar(st.kind, st.k, t), tip = P(r, t); tube([V(0, Y0 + 0.01, 0), V(tip.x, Y0 + 0.01, tip.z)], 0.006, r < 0 ? 0xc0392b : 0x2f6fae); ball(V(tip.x, Y0 + 0.01, tip.z), 0.014, 0xc0392b);
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.03, 16), mat(0x555a60)); hub.position.set(0, Y0, 0); dyn.add(hub); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.kurven3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
