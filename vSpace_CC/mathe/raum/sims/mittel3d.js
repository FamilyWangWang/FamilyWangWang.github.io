/* Mathematik Kl. 7–10 – Waage-Gleichungen, Symmetrieebenen, Stümpfe, Strahlensätze an der Laterne (ES module).
   mode 'waage': beam balance for a·x + b = c·x + d (gl a: 3x + 2 = x + 8, x = 3; gl b: 4x + 1 = 2x + 9, x = 4;
       gl c: 5x + 3 = 2x + 15, x = 4). schritt 0 … 3: 0 start, 1 take c·x from both pans, 2 take b weights from both pans,
       3 divide both pans by (a − c). falsch: the current step was done on the left pan only (right pan one step behind).
       The boxes have their true mass x; the beam tilts towards the heavier side.
   mode 'sym': body (wuerfel, saeule = square prism 1 × 2 × 1, quader 1.6 × 1 × 1.2, pyramide = square pyramid) and one of nine
       candidate planes through the centre of its bounding box (1–3: parallel to the faces; 4–9: diagonal). A plane is a plane of
       symmetry when the mirrored vertex set equals the vertex set (computed). Counts: cube 9, square prism 5, cuboid 3, pyramid 4.
   mode 'stumpf': square pyramid (a = 6, H = 8, V = 96) or cone (r = 3, H = 8, V = 24π); cut parallel to the base at height
       t = 1 … 7 (step 1). Frustum V = V·(1 − q³) with q = (8 − t)/8. ab: lift the cut-off top.
   mode 'laterne': street lamp H = 5 m; person kind (1.25 m) or gross (2 m) at distance d = 1 … 9 m (step 1) from the foot of the
       lamp. Shadow s = p · d / (H − p): child d/3, adult 2d/3.
   apply(cfg) keys: mode, gl, schritt, falsch, body, ebene, form, t, ab, pers, d, hide, reset, locked
   seen: 'w:<gl>:<schritt>:<falsch 0/1>' · 's:<body>:<ebene>' · 'p:<form>:<t>:<ab 0/1>' · 'l:<pers>:<d>'
   Registers window.Sims.mittel3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  gl: L3('Gleichung', '方程', 'Equation'), schritt: L3('Umformungsschritt', '变形步骤', 'Transformation step'), falsch: L3('nur auf der linken Seite umformen', '只在左边变形', 'transform the left side only'),
  body: L3('Körper', '立体', 'Solid'), bodyO: { wuerfel: L3('Würfel', '正方体', 'cube'), saeule: L3('quadratische Säule', '正四棱柱', 'square prism'), quader: L3('Quader', '长方体', 'cuboid'), pyramide: L3('quadratische Pyramide', '正四棱锥', 'square pyramid') },
  ebene: L3('Ebene Nr.', '平面编号', 'Plane no.'), form: L3('Körper', '立体', 'Solid'), formO: { pyramide: L3('Pyramide', '棱锥', 'pyramid'), kegel: L3('Kegel', '圆锥', 'cone') },
  t: L3('Höhe des Stumpfs (cm)', '台体的高（cm）', 'Height of the frustum (cm)'), ab: L3('Spitze abheben', '把顶部拿开', 'lift off the top'),
  pers: L3('Person', '人', 'Person'), persO: { kind: L3('Kind (1,25 m)', '儿童（1.25 m）', 'child (1.25 m)'), gross: L3('Erwachsene Person (2 m)', '成人（2 m）', 'adult (2 m)') },
  d: L3('Abstand vom Laternenmast (m)', '与灯柱的距离（m）', 'Distance from the lamp post (m)'),
  roW: L3('{eq} · {w}', '{eq} · {w}', '{eq} · {w}'), gleich: L3('die Waage ist im Gleichgewicht', '天平平衡', 'the balance is level'),
  links: L3('die Waage neigt sich nach links – die Gleichung stimmt nicht mehr', '天平向左倾斜——等式不再成立', 'the balance tips to the left – the equation no longer holds'),
  rechts: L3('die Waage neigt sich nach rechts – die Gleichung stimmt nicht mehr', '天平向右倾斜——等式不再成立', 'the balance tips to the right – the equation no longer holds'),
  roS: L3('{b}, Ebene {k}: {r} · bisher gefundene Symmetrieebenen: {n}', '{b}，平面 {k}：{r} · 目前找到的对称面：{n} 个', '{b}, plane {k}: {r} · planes of symmetry found so far: {n}'),
  ja: L3('Symmetrieebene – das Spiegelbild deckt sich mit dem Körper', '是对称面——镜像与立体重合', 'plane of symmetry – the mirror image matches the solid'), nein: L3('keine Symmetrieebene – das Spiegelbild (orange) weicht ab', '不是对称面——镜像（橙色）不重合', 'not a plane of symmetry – the mirror image (orange) differs'),
  roP: L3('{f}stumpf der Höhe {t} cm: V = {v} cm³ = {p} % des ganzen Körpers · abgeschnittene Spitze: {s} cm³', '高 {t} cm 的{f}台：V = {v} cm³ = 整体的 {p} % · 截去的顶部：{s} cm³', '{f} frustum of height {t} cm: V = {v} cm³ = {p} % of the whole solid · cut-off top: {s} cm³'),
  pS: L3('Pyramiden', '棱', 'pyramid'), kS: L3('Kegel', '圆', 'cone'),
  roL: L3('{p} m groß, {d} m vom Mast: Schatten {s} m · {p} : 5 = {s} : {ds}', '身高 {p} m，离灯柱 {d} m：影长 {s} m · {p} : 5 = {s} : {ds}', '{p} m tall, {d} m from the post: shadow {s} m · {p} : 5 = {s} : {ds}'),
  tW: L3('Gleichung zum aktuellen Stand', '当前的方程', 'Equation at this stage'), tS: L3('Die neun geprüften Ebenen', '检查过的九个平面', 'The nine planes checked'), tP: L3('Volumenanteile', '体积所占比例', 'Shares of the volume'), tL: L3('Seitenansicht: ähnliche Dreiecke', '侧视图：相似三角形', 'Side view: similar triangles'),
  stumpfW: L3('Stumpf', '台体', 'frustum'), spitzeW: L3('Spitze', '顶部', 'top'), schatten: L3('Schatten', '影子', 'shadow'), lampe: L3('Lampe 5 m', '路灯 5 m', 'lamp 5 m'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
const EQ = { a: [3, 2, 1, 8], b: [4, 1, 2, 9], c: [5, 3, 2, 15] };
export const xTrue = gl => { const [a, b, c, d] = EQ[gl]; return (d - b) / (a - c); };
export function pans(gl, s) { const [a, b, c, d] = EQ[gl], k = a - c; return [[a, b, c, d], [k, b, 0, d], [k, 0, 0, d - b], [1, 0, 0, (d - b) / k]][s]; }
export function state(gl, s, falsch) { const L = pans(gl, s), R = falsch && s > 0 ? pans(gl, s - 1) : L; return { Lx: L[0], L1: L[1], Rx: R[2], R1: R[3] }; }
export function tilt(gl, s, falsch) { const x = xTrue(gl), st = state(gl, s, falsch), l = st.Lx * x + st.L1, r = st.Rx * x + st.R1; return Math.abs(l - r) < 1e-9 ? 0 : (l > r ? -1 : 1); }
const term = (nx, n1) => { const p = []; if (nx) p.push(nx === 1 ? 'x' : nx + 'x'); if (n1) p.push(String(n1)); return p.length ? p.join(' + ') : '0'; };
const OPS = gl => { const [a, b, c] = EQ[gl]; return ['', '| − ' + (c === 1 ? 'x' : c + 'x'), '| − ' + b, '| : ' + (a - c)]; };
const BODIES = {
  wuerfel: { v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(p => p.map(c => c * 0.5)), box: [1, 1, 1] },
  saeule: { v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([x, y, z]) => [x * 0.5, y, z * 0.5]), box: [1, 2, 1] },
  quader: { v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([x, y, z]) => [x * 0.8, y * 0.5, z * 0.6]), box: [1.6, 1, 1.2] },
  pyramide: { v: [[-0.6, -0.5, -0.6], [0.6, -0.5, -0.6], [0.6, -0.5, 0.6], [-0.6, -0.5, 0.6], [0, 0.7, 0]] }
};
const BOX_E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]], PYR_E = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 4], [2, 4], [3, 4]];
const NORMALS = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, -1], [1, 0, 1], [1, -1, 0], [1, 1, 0], [0, 1, -1], [0, 1, 1]].map(n => { const l = Math.hypot(...n); return n.map(c => c / l); });
const centre = vs => [0, 1, 2].map(i => (Math.min(...vs.map(v => v[i])) + Math.max(...vs.map(v => v[i]))) / 2);
const reflect = (v, c, n) => { const d = (v[0] - c[0]) * n[0] + (v[1] - c[1]) * n[1] + (v[2] - c[2]) * n[2]; return v.map((x, i) => x - 2 * d * n[i]); };
export function isSym(body, k) { const vs = BODIES[body].v, c = centre(vs), n = NORMALS[k - 1]; return vs.every(v => { const r = reflect(v, c, n); return vs.some(w => Math.hypot(w[0] - r[0], w[1] - r[1], w[2] - r[2]) < 1e-6); }); }
export const symCount = body => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(k => isSym(body, k)).length;
const H = 8;
export const vWhole = form => form === 'pyramide' ? 96 : 24 * Math.PI;
export const vFrustum = (form, t) => vWhole(form) * (1 - Math.pow((H - t) / H, 3));
const LH = 5, PH = { kind: 1.25, gross: 2 };
export const shadow = (pers, d) => PH[pers] * d / (LH - PH[pers]);
const fm = x => { const r = Math.round(x * 100) / 100; return N(r, Number.isInteger(r) ? 0 : Number.isInteger(Math.round(r * 100) / 10) ? 1 : 2); };

function makeFlat(init) {
  const st = Object.assign({ mode: 'waage', gl: 'a', schritt: 0, falsch: false, body: 'wuerfel', ebene: 1, form: 'pyramide', t: 4, ab: false, pers: 'kind', d: 3, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.gl = Controls.segmented({ label: () => T(STR.gl), value: st.gl, options: Object.keys(EQ).map(g => ({ value: g, label: () => { const [a, b, c, d] = EQ[g]; return term(a, b) + ' = ' + term(c, d); } })), onChange: guard('gl', v => { st.gl = v; }) });
    ctl.schritt = sl('schritt', 0, 3, 1, v => N(v, 0)); ctl.falsch = tg('falsch');
    ctl.body = Controls.segmented({ label: () => T(STR.body), value: st.body, options: Object.keys(BODIES).map(b => ({ value: b, label: () => T(STR.bodyO[b]) })), onChange: guard('body', v => { st.body = v; }) });
    ctl.ebene = sl('ebene', 1, 9, 1, v => N(v, 0));
    ctl.form = Controls.segmented({ label: () => T(STR.form), value: st.form, options: ['pyramide', 'kegel'].map(f => ({ value: f, label: () => T(STR.formO[f]) })), onChange: guard('form', v => { st.form = v; }) });
    ctl.t = sl('t', 1, 7, 1, v => N(v, 0)); ctl.ab = tg('ab');
    ctl.pers = Controls.segmented({ label: () => T(STR.pers), value: st.pers, options: ['kind', 'gross'].map(p => ({ value: p, label: () => T(STR.persO[p]) })), onChange: guard('pers', v => { st.pers = v; }) });
    ctl.d = sl('d', 1, 9, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ waage: ['gl', 'schritt', 'falsch'], sym: ['body', 'ebene'], stumpf: ['form', 't', 'ab'], laterne: ['pers', 'd'] })[st.mode];
  const found = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(k => st.seen.includes(`s:${st.body}:${k}`) && isSym(st.body, k)).length;
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'waage') { const f = st.falsch && st.schritt > 0; see(`w:${st.gl}:${st.schritt}:${f ? 1 : 0}`); const s = state(st.gl, st.schritt, f), tl = tilt(st.gl, st.schritt, f);
      ro = T(STR.roW).replace('{eq}', term(s.Lx, s.L1) + ' = ' + term(s.Rx, s.R1)).replace('{w}', T(tl === 0 ? STR.gleich : tl < 0 ? STR.links : STR.rechts)); }
    else if (M === 'sym') { see(`s:${st.body}:${st.ebene}`); ro = T(STR.roS).replace('{b}', T(STR.bodyO[st.body])).replace('{k}', N(st.ebene, 0)).replace('{r}', T(isSym(st.body, st.ebene) ? STR.ja : STR.nein)).replace('{n}', N(found(), 0)); }
    else if (M === 'stumpf') { see(`p:${st.form}:${st.t}:${st.ab ? 1 : 0}`); const W = vWhole(st.form), v = vFrustum(st.form, st.t);
      ro = T(STR.roP).replace('{f}', T(st.form === 'pyramide' ? STR.pS : STR.kS)).replace('{t}', N(st.t, 0)).replace('{v}', fm(v)).replace('{p}', N(v / W * 100, 1)).replace('{s}', fm(W - v)); }
    else { see(`l:${st.pers}:${st.d}`); const s = shadow(st.pers, st.d); ro = T(STR.roL).replace(/\{p\}/g, fm(PH[st.pers])).replace('{d}', N(st.d, 0)).replace(/\{s\}/g, fm(s)).replace('{ds}', fm(st.d + s)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const rect = (x, y, w, h, style) => s.el('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const title = k => tx(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    if (M === 'waage') {
      title('tW'); const ops = OPS(st.gl);
      for (let k = 0; k <= st.schritt; k++) { const p = pans(st.gl, k), cur = k === st.schritt, f = cur && st.falsch && k > 0;
        const L = p, R = f ? pans(st.gl, k - 1) : p;
        tx(150, 42 + k * 30, term(L[0], L[1]), 13, 'end', cur ? 'var(--text)' : 'var(--muted)', cur ? 700 : 500); tx(170, 42 + k * 30, f ? (st.hide ? '?' : '≠') : '=', 13, 'middle', f ? '#c0392b' : 'var(--text)', 700);
        tx(190, 42 + k * 30, term(R[2], R[3]), 13, 'start', cur ? 'var(--text)' : 'var(--muted)', cur ? 700 : 500);
        if (k < 3 && k < st.schritt) tx(300, 42 + k * 30, ops[k + 1], 10, 'start', '#2f6fae', 600); }
    } else if (M === 'sym') {
      title('tS'); for (let k = 1; k <= 9; k++) { const x = 30 + (k - 1) * 32, y = 60, seenK = !st.hide && st.seen.includes(`s:${st.body}:${k}`), ok = isSym(st.body, k);
        rect(x, y, 26, 26, `fill:${!seenK ? 'transparent' : ok ? '#2f8f5b' : '#7f8c8d'};stroke:${k === st.ebene ? '#d0632c' : 'var(--muted)'};stroke-width:${k === st.ebene ? 2 : 0.8};rx:3`);
        tx(x + 13, y + 17, N(k, 0), 10, 'middle', seenK ? '#fff' : 'var(--text)', 700); if (seenK) tx(x + 13, y + 40, ok ? '✓' : '✗', 10, 'middle', ok ? '#2f8f5b' : '#7f8c8d', 700); }
    } else if (M === 'stumpf') {
      title('tP'); const W = vWhole(st.form), v = vFrustum(st.form, st.t), q = (H - st.t) / H, X0 = 60, B = 140, sc = 12;
      const half = st.form === 'pyramide' ? 3 : 3;
      s.el('path', { d: `M${X0 - half * sc},${B}L${X0 + half * sc},${B}L${X0},${B - H * sc}Z`, style: 'fill:#9fb8d6;stroke:#2f6fae;stroke-width:1' });
      s.el('path', { d: `M${X0 - half * q * sc},${B - st.t * sc}L${X0 + half * q * sc},${B - st.t * sc}L${X0},${B - H * sc}Z`, style: 'fill:#f0c27a;stroke:#d0632c;stroke-width:1' });
      line(X0 - half * sc - 6, B - st.t * sc, X0 + half * sc + 6, B - st.t * sc, 'stroke:#c0392b;stroke-width:1;stroke-dasharray:3 2');
      if (!st.hide) { const bw = 160; rect(140, 70, bw * v / W, 22, 'fill:#9fb8d6'); rect(140 + bw * v / W, 70, bw * (1 - v / W), 22, 'fill:#f0c27a');
        tx(140, 64, T(STR.stumpfW) + ' ' + N(v / W * 100, 1) + ' %', 8, 'start', '#2f6fae', 600); tx(300, 106, T(STR.spitzeW) + ' ' + N((1 - v / W) * 100, 1) + ' %', 8, 'end', '#d0632c', 600); }
    } else {
      title('tL'); const sc = 16, X0 = 30, B = 140, p = PH[st.pers], sh = shadow(st.pers, st.d), xd = X0 + st.d * sc, xs = xd + sh * sc;
      line(X0 - 10, B, 330, B, 'stroke:var(--muted);stroke-width:0.8'); line(X0, B, X0, B - LH * sc, 'stroke:var(--text);stroke-width:2.5'); s.el('circle', { cx: X0, cy: B - LH * sc, r: 4, style: 'fill:#f1c40f' });
      tx(X0 + 6, B - LH * sc + 3, T(STR.lampe), 7.5, 'start');
      line(xd, B, xd, B - p * sc, 'stroke:#2f6fae;stroke-width:3');
      if (!st.hide) { line(X0, B - LH * sc, xs, B, 'stroke:#e6b800;stroke-width:1;stroke-dasharray:4 2'); line(xd, B, xs, B, 'stroke:#333;stroke-width:4');
        tx((xd + xs) / 2, B + 24, T(STR.schatten) + ' ' + fm(sh) + ' m', 7.5, 'middle', 'var(--text)', 600); }
      tx((X0 + xd) / 2, B + 12, 'd = ' + N(st.d, 0) + ' m', 7.5);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'gl', 'schritt', 'falsch', 'body', 'ebene', 'form', 't', 'ab', 'pers', 'd'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { waage: [V(0, 0.44, 1.08), V(0, 0.27, 0)], sym: [V(0.85, 0.85, 1.25), V(0, 0.2, 0)], stumpf: [V(0.62, 0.5, 1.02), V(0, 0.24, 0)], laterne: [V(0.6, 0.55, 1.4), V(0.55, 0.2, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.waage[0], target: CAM.waage[1], fov: 38, minDistance: 0.4, maxDistance: 8, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const lines = (pairs, color, parent = dyn) => { const g = new THREE.BufferGeometry().setFromPoints(pairs.flat()); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color })); parent.add(l); return l; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.gl, st.schritt, st.falsch, st.body, st.ebene, st.form, st.t, st.ab, st.pers, st.d, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'waage') {
      const f = st.falsch && st.schritt > 0, s = state(st.gl, st.schritt, f), tl = tilt(st.gl, st.schritt, f), ang = st.hide ? 0 : -tl * 0.09;
      add(new THREE.BoxGeometry(0.3, 0.02, 0.18), mat(0x555555), 0, 0.01, 0); add(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 12), mat(0x777777, { metalness: 0.6 }), 0, 0.23, 0);
      const beam = new THREE.Group(); beam.position.set(0, 0.44, 0); beam.rotation.z = ang; dyn.add(beam); add(new THREE.BoxGeometry(0.9, 0.018, 0.03), mat(0x8a6a3a), 0, 0, 0, beam);
      const sideObjs = (nx, n1, sx) => { const end = V(sx * 0.42, 0, 0).applyAxisAngle(V(0, 0, 1), ang).add(beam.position), py = end.y - 0.2;
        add(new THREE.CylinderGeometry(0.0015, 0.0015, 0.2, 6), mat(0x444444), end.x, end.y - 0.1, 0); add(new THREE.CylinderGeometry(0.15, 0.15, 0.01, 36), mat(0xb8bec5, { metalness: 0.7, roughness: 0.3 }), end.x, py, 0);
        for (let i = 0; i < nx; i++) { add(new THREE.BoxGeometry(0.05, 0.05, 0.05), mat(0xd0632c), end.x - 0.105 + (i % 4) * 0.07, py + 0.03 + Math.floor(i / 4) * 0.052, -0.045); }
        for (let i = 0; i < n1; i++) { add(new THREE.CylinderGeometry(0.016, 0.016, 0.022, 16), mat(0x8f969c, { metalness: 0.7 }), end.x - 0.1 + (i % 6) * 0.04, py + 0.016 + Math.floor(i / 6) * 0.024, 0.07); }
        return V(end.x, py, 0); };
      const pl = sideObjs(s.Lx, s.L1, -1), pr = sideObjs(s.Rx, s.R1, 1);
      label(0, V(pl.x, pl.y + 0.2, 0), term(s.Lx, s.L1)); label(1, V(pr.x, pr.y + 0.2, 0), term(s.Rx, s.R1));
    } else if (M === 'sym') {
      const B = BODIES[st.body], vs = B.v, c = centre(vs), n = NORMALS[st.ebene - 1], sc = 0.32, P = v => V(v[0] * sc, v[1] * sc, v[2] * sc), E = st.body === 'pyramide' ? PYR_E : BOX_E;
      const G = new THREE.Group(); G.position.y = -Math.min(...vs.map(v => v[1])) * sc + 0.004; dyn.add(G);
      const solidM = mat(0x9fb8d6, { transparent: true, opacity: 0.55 });
      if (st.body === 'pyramide') { const g = add(new THREE.ConeGeometry(0.6 * Math.SQRT2 * sc, 1.2 * sc, 4, 1), solidM, 0, 0.1 * sc, 0, G); g.rotation.y = Math.PI / 4; }
      else add(new THREE.BoxGeometry(...B.box.map(x => x * sc)), solidM, 0, 0, 0, G);
      lines(E.map(([a, b]) => [P(vs[a]), P(vs[b])]), 0x2f6fae, G);
      if (!st.hide) { const rv = vs.map(v => reflect(v, c, n)); lines(E.map(([a, b]) => [P(rv[a]), P(rv[b])]), 0xd0632c, G); }
      const pm = add(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ color: 0x2f8f5b, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }), c[0] * sc, c[1] * sc, c[2] * sc, G);
      pm.quaternion.setFromUnitVectors(V(0, 0, 1), V(...n)); label(0, V(0, 0.42 + G.position.y, 0), T(STR.bodyO[st.body]) + ' · ' + T(STR.ebene) + ' ' + N(st.ebene, 0));
    } else if (M === 'stumpf') {
      const sc = 0.055, q = (H - st.t) / H, pyr = st.form === 'pyramide', seg = pyr ? 4 : 48, r0 = pyr ? 3 * Math.SQRT2 : 3, lift = st.ab ? 0.12 : 0;
      const fr = add(new THREE.CylinderGeometry(r0 * q * sc, r0 * sc, st.t * sc, seg, 1), mat(0x9fb8d6, { flatShading: pyr }), 0, st.t * sc / 2, 0); if (pyr) fr.rotation.y = Math.PI / 4;
      const tp = add(new THREE.ConeGeometry(r0 * q * sc, (H - st.t) * sc, seg, 1), mat(0xf0c27a, { flatShading: pyr }), 0, st.t * sc + (H - st.t) * sc / 2 + lift, 0); if (pyr) tp.rotation.y = Math.PI / 4;
      if (!st.hide) { label(0, V(0.28, st.t * sc / 2, 0), 'V = ' + fm(vFrustum(st.form, st.t)) + ' cm³'); label(1, V(0.25, st.t * sc + (H - st.t) * sc / 2 + lift, 0), fm(vWhole(st.form) - vFrustum(st.form, st.t)) + ' cm³'); }
      label(2, V(-0.3, st.t * sc / 2, 0), 'h = ' + N(st.t, 0) + ' cm');
    } else {
      const sc = 0.08, p = PH[st.pers], sh = shadow(st.pers, st.d), xd = st.d * sc;
      add(new THREE.BoxGeometry(1.6, 0.01, 0.4), mat(0x9a9a9a, { roughness: 0.9 }), 0.7, 0.003, 0);
      add(new THREE.CylinderGeometry(0.01, 0.014, LH * sc, 12), mat(0x333333, { metalness: 0.6 }), 0, LH * sc / 2, 0);
      add(new THREE.SphereGeometry(0.022, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe27a }), 0, LH * sc, 0);
      const pl = new THREE.PointLight(0xfff1c0, 0.6, 3); pl.position.set(0, LH * sc, 0); dyn.add(pl);
      add(new THREE.CylinderGeometry(0.018, 0.018, p * sc - 0.03, 14), mat(0x2f6fae), xd, (p * sc - 0.03) / 2 + 0.008, 0); add(new THREE.SphereGeometry(0.017, 14, 10), mat(0xf2c9a0), xd, p * sc - 0.012, 0);
      if (!st.hide && sh > 0) { add(new THREE.BoxGeometry(sh * sc, 0.002, 0.04), new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: 0.75 }), xd + sh * sc / 2, 0.01, 0);
        lines([[V(0, LH * sc, 0), V(xd + sh * sc, 0.01, 0)]], 0xe6b800); label(1, V(xd + sh * sc / 2, 0.03, 0.06), T(STR.schatten) + ' ' + fm(sh) + ' m'); }
      label(0, V(0, LH * sc + 0.05, 0), T(STR.lampe)); label(2, V(xd, p * sc + 0.04, 0), fm(p) + ' m');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mittel3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
