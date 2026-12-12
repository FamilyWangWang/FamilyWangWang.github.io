/* Optik 4 – Hohl- und Parabolspiegel, Farbfehler und Achromat, Blende und Schärfentiefe, Prisma (ES module).
   mode 'spiegel': concave mirror, radius R = 100 cm, vertex at x = 0, rays parallel to the axis at heights up to ap
       (10 … 80 cm, step 10). form 'sph': sphere, a ray at height h crosses the axis at x = R − R/(2 cos θ), sin θ = h/R
       (paraxial f = R/2 = 50 cm). form 'par': paraboloid x = h²/(2R), every parallel ray passes the focus x = 50 cm.
   mode 'chrom': thin lens, f_d = 100 mm, ray height h = 10 mm. Crown BK7 n_C 1.5143, n_d 1.5168, n_F 1.5224:
       f = 51.68/(n − 1) → red 100.49, green 100.00, blue 98.93 mm. achro: crown + flint F2 (n_C 1.6150, n_d 1.6200,
       n_F 1.6321) with K1 = 0.04482, K2 = −0.02123 mm⁻¹ → red and blue 100.05 mm, green 100.00 mm.
       Screen at s = 97 … 103 mm (step 0.5); spot diameter = 2h · |s − f|/f.  3D: focal differences drawn 20× larger.
   mode 'blende': camera lens f = 50 mm focused on 2 m. Objects at 1.5 m, 2 m, 3 m. f-number k from KS.
       Image distance v = 1/(1/f − 1/g); blur diameter on the sensor b = (f/k) · |v − v₀|/v. Sharp if b ≤ 30 µm.
       Light through the aperture ∝ 1/k².
   mode 'prisma': prism with apex angle γ = 60°, BK7. Incidence α = 30 … 80° (step 1). β₁ = asin(sin α/n), β₂ = γ − β₁,
       exit α₂ = asin(n sin β₂), deviation δ = α + α₂ − γ. Minimum (n_d) δ = 38.6° at α = 49.3° (symmetric path).
       farb: show red and blue rays (n_C, n_F).
   apply(cfg) keys: mode, form, ap, achro, s, kI, a, farb, hide, reset, locked
   seen: 's:<form>:<ap>' · 'c:<achro01>:<s>' · 'b:<k>' · 'p:<a>:<farb01>'
   Registers window.Sims.abbild3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
const STR = {
  form: L3('Spiegelform', '镜面形状', 'Mirror shape'), formO: { sph: L3('Kugelspiegel', '球面镜', 'spherical'), par: L3('Parabolspiegel', '抛物面镜', 'parabolic') },
  ap: L3('größte Strahlhöhe (cm)', '最大光线高度（cm）', 'Largest ray height (cm)'),
  achro: L3('Achromat (Kronglas + Flintglas)', '消色差透镜（冕牌玻璃 + 火石玻璃）', 'Achromat (crown + flint glass)'), s: L3('Abstand des Schirms von der Linse (mm)', '屏到透镜的距离（mm）', 'Distance of the screen from the lens (mm)'),
  kI: L3('Blendenzahl', '光圈数', 'f-number'),
  a: L3('Einfallswinkel α (Grad)', '入射角 α（度）', 'Angle of incidence α (degrees)'), farb: L3('rotes und blaues Licht getrennt zeigen', '分别显示红光和蓝光', 'Show red and blue light separately'),
  roS: L3('{form}: Strahlen in {h} cm Höhe schneiden die Achse bei {x} cm · achsennahe Strahlen bei 50 cm · Unterschied {d} cm', '{form}：{h} cm 高的光线在 {x} cm 处与光轴相交 · 近轴光线在 50 cm 处 · 相差 {d} cm', '{form}: rays at {h} cm height cross the axis at {x} cm · rays near the axis at 50 cm · difference {d} cm'),
  roC: L3('Schirm bei {s} mm · Fleckdurchmesser: rot {r} mm, grün {g} mm, blau {b} mm', '屏在 {s} mm · 光斑直径：红 {r} mm，绿 {g} mm，蓝 {b} mm', 'Screen at {s} mm · spot diameter: red {r} mm, green {g} mm, blue {b} mm'),
  roB: L3('f/{k} · Unschärfekreis: 1,5 m {a} µm, 2 m {b} µm, 3 m {c} µm ({n}) · Licht {L} % von f/1,4', 'f/{k} · 弥散圆：1.5 m {a} µm，2 m {b} µm，3 m {c} µm（{n}）· 进光量为 f/1.4 的 {L} %', 'f/{k} · blur circle: 1.5 m {a} µm, 2 m {b} µm, 3 m {c} µm ({n}) · light {L} % of f/1.4'),
  sharpAll: L3('alles scharf', '全部清晰', 'everything sharp'), sharpN: L3('{n} von 3 scharf', '3 个中 {n} 个清晰', '{n} of 3 sharp'),
  roP: L3('α = {a}° · im Prisma {b1}° und {b2}° zu den Loten · Austritt {a2}° · Ablenkung δ = {d}°', 'α = {a}° · 棱镜内与法线夹角 {b1}° 和 {b2}° · 出射 {a2}° · 偏向角 δ = {d}°', 'α = {a}° · inside the prism {b1}° and {b2}° to the normals · exit {a2}° · deviation δ = {d}°'),
  roPf: L3(' · rot {r}°, blau {bl}°', ' · 红 {r}°，蓝 {bl}°', ' · red {r}°, blue {bl}°'),
  tS: L3('Schnittpunkt mit der Achse je nach Strahlhöhe', '不同高度光线与光轴的交点', 'Axis crossing depending on ray height'), tC: L3('Fleckdurchmesser am Schirm (mm)', '屏上光斑直径（mm）', 'Spot diameter on the screen (mm)'),
  tB: L3('Unschärfekreis (µm), scharf bis 30 µm', '弥散圆（µm），30 µm 以内为清晰', 'Blur circle (µm), sharp up to 30 µm'), tP: L3('Ablenkung δ je nach Einfallswinkel α', '偏向角 δ 随入射角 α 的变化', 'Deviation δ depending on angle of incidence α'),
  height: L3('Strahlhöhe (cm)', '光线高度（cm）', 'ray height (cm)'), sharp: L3('scharf', '清晰', 'sharp'),
  F: L3('Brennpunkt', '焦点', 'focus'), mirror: L3('Spiegel', '镜面', 'mirror'), screen: L3('Schirm', '屏', 'screen'), lens: L3('Linse', '透镜', 'lens'), exag: L3('Farbfehler 20-fach vergrößert', '色差放大 20 倍', 'colour error enlarged 20×'),
  sensor: L3('Sensor', '传感器', 'sensor'), iris: L3('Blende', '光圈', 'aperture'), imgS: L3('Bildseite stark gedehnt', '像方大幅拉伸', 'image side strongly stretched'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- optics ---------- */
const RM = 100;
export function mirrorCross(form, h) { if (form === 'par') return RM / 2; const c = Math.cos(Math.asin(h / RM)); return RM - RM / (2 * c); }
export const NC = { r: 1.5143, g: 1.5168, b: 1.5224 }, NF = { r: 1.6150, g: 1.6200, b: 1.6321 };
export function focal(col, achro) { return achro ? 1 / (0.04482 * (NC[col] - 1) - 0.02123 * (NF[col] - 1)) : 51.68 / (NC[col] - 1); }
export const spot = (col, achro, s) => 2 * 10 * Math.abs(s - focal(col, achro)) / focal(col, achro);
export const KS = [1.4, 2, 2.8, 4, 5.6, 8, 11, 16];
const vImg = g => 1 / (1 / 50 - 1 / g);
export const blur = (g, k) => 50 / k * Math.abs(vImg(g) - vImg(2000)) / vImg(g) * 1000;
export function prism(a, n, g = 60) {
  const b1 = Math.asin(Math.sin(a * R) / n) / R, b2 = g - b1, x = n * Math.sin(b2 * R);
  if (x > 1) return { b1, b2, tir: true };
  const a2 = Math.asin(x) / R; return { b1, b2, a2, d: a + a2 - g };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'spiegel', form: 'sph', ap: 20, achro: false, s: 100, kI: 0, a: 40, farb: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.form = seg('form', ['sph', 'par']); ctl.ap = sl('ap', 10, 80, 10, v => N(v, 0));
    ctl.achro = tg('achro'); ctl.s = sl('s', 97, 103, 0.5, v => N(v, 1));
    ctl.kI = sl('kI', 0, 7, 1, v => 'f/' + N(KS[Math.round(v)], 1));
    ctl.a = sl('a', 30, 80, 1, v => N(v, 0) + '°'); ctl.farb = tg('farb');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ spiegel: ['form', 'ap'], chrom: ['achro', 's'], blende: ['kI'], prisma: ['a', 'farb'] })[st.mode];
  const nn = (x, d) => { const r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d); return r === 0 ? '0' : N(r, d); };
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'spiegel') { see(`s:${st.form}:${st.ap}`); const x = mirrorCross(st.form, st.ap);
      ro = T(STR.roS).replace('{form}', T(STR.formO[st.form])).replace('{h}', N(st.ap, 0)).replace('{x}', nn(x, 1)).replace('{d}', nn(50 - x, 1)); }
    else if (M === 'chrom') { see(`c:${st.achro ? 1 : 0}:${st.s}`);
      ro = T(STR.roC).replace('{s}', N(st.s, 1)).replace('{r}', nn(spot('r', st.achro, st.s), 2)).replace('{g}', nn(spot('g', st.achro, st.s), 2)).replace('{b}', nn(spot('b', st.achro, st.s), 2)); }
    else if (M === 'blende') { const k = KS[st.kI]; see(`b:${k}`); const bl = [1500, 2000, 3000].map(g => blur(g, k)), ns = bl.filter(b => b <= 30).length;
      ro = T(STR.roB).replace('{k}', N(k, 1)).replace('{a}', nn(bl[0], 0)).replace('{b}', nn(bl[1], 0)).replace('{c}', nn(bl[2], 0)).replace('{n}', ns === 3 ? T(STR.sharpAll) : T(STR.sharpN).replace('{n}', ns)).replace('{L}', nn(100 * 1.96 / (k * k), k > 8 ? 1 : 0)); }
    else { see(`p:${st.a}:${st.farb ? 1 : 0}`); const P = prism(st.a, NC.g);
      ro = T(STR.roP).replace('{a}', N(st.a, 0)).replace('{b1}', N(P.b1, 1)).replace('{b2}', N(P.b2, 1)).replace('{a2}', N(P.a2, 1)).replace('{d}', N(P.d, 1));
      if (st.farb) ro += T(STR.roPf).replace('{r}', N(prism(st.a, NC.r).d, 1)).replace('{bl}', N(prism(st.a, NC.b).d, 1)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style: 'fill:none;' + style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const axes = () => { line(45, 148, 320, 148, 'stroke:var(--muted)'); line(45, 24, 45, 148, 'stroke:var(--muted)'); };
    if (M === 'spiegel') {
      title('tS'); const X = x => 45 + (x - 10) / 45 * 270, Y = h => 148 - h / 80 * 108; axes();
      [10, 20, 30, 40, 50].forEach(x => tx(X(x), 158, N(x, 0), 7)); tx(320, 168, 'cm', 7.5, 'end'); [20, 40, 60, 80].forEach(h => tx(41, Y(h) + 3, String(h), 7, 'end')); tx(49, 30, T(STR.height), 7.5, 'start');
      line(X(50), 148, X(50), 24, 'stroke:var(--muted);stroke-dasharray:3 2');
      if (st.hide) return;
      const a = []; for (let h = 0; h <= st.ap + 0.01; h += 1) a.push([X(mirrorCross(st.form, h)), Y(h)]); path(a, 'stroke:#2f6fae;stroke-width:1.8');
      s.el('circle', { cx: X(mirrorCross(st.form, st.ap)), cy: Y(st.ap), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'chrom') {
      title('tC'); const X = x => 45 + (x - 97) / 6 * 270, Y = d => 148 - d / 1.3 * 116; axes();
      [97, 98, 99, 100, 101, 102, 103].forEach(x => tx(X(x), 158, N(x, 0), 7)); tx(320, 168, 'mm', 7.5, 'end'); [0.5, 1].forEach(d => tx(41, Y(d) + 3, N(d, 1), 7, 'end'));
      if (st.hide) return;
      [['r', '#d0342c'], ['g', '#2f8f5b'], ['b', '#2f5fd0']].forEach(([c, col]) => { const a = []; for (let x = 97; x <= 103.001; x += 0.05) a.push([X(x), Y(Math.min(1.3, spot(c, st.achro, x)))]); path(a, `stroke:${col};stroke-width:1.5`); });
      line(X(st.s), 148, X(st.s), 24, 'stroke:#7f8c8d;stroke-width:1;stroke-dasharray:2 2');
    } else if (M === 'blende') {
      title('tB'); const k = KS[st.kI], Y = b => 148 - Math.min(b, 320) / 320 * 116; axes();
      [100, 200, 300].forEach(b => tx(41, Y(b) + 3, String(b), 7, 'end'));
      line(45, Y(30), 320, Y(30), 'stroke:#2f8f5b;stroke-dasharray:3 2'); tx(318, Y(30) - 3, T(STR.sharp), 7.5, 'end', '#2f8f5b', 600);
      [[1500, '1,5 m'], [2000, '2 m'], [3000, '3 m']].forEach(([g, l], i) => { const x = 95 + i * 80, b = blur(g, k); tx(x, 160, l, 8, 'middle', 'var(--text)', 600);
        if (!st.hide) { s.el('rect', { x: x - 20, y: Y(b), width: 40, height: Math.max(0.5, 148 - Y(b)), style: `fill:${b <= 30 ? '#2f8f5b' : '#e08a3c'};fill-opacity:0.75` }); if (b > 320) tx(x, Y(b) + 10, nn(b, 0), 7.5, 'middle', '#fff', 700); } });
    } else {
      title('tP'); const X = a => 45 + (a - 30) / 50 * 270, Y = d => 148 - (d - 35) / 25 * 116; axes();
      [30, 40, 50, 60, 70, 80].forEach(a => tx(X(a), 158, a + '°', 7)); tx(320, 168, 'α', 8, 'end'); [40, 50, 60].forEach(d => tx(41, Y(d) + 3, d + '°', 7, 'end')); tx(49, 30, 'δ', 8, 'start');
      if (st.hide) return;
      const cur = n => { const a = []; for (let x = 30; x <= 80.001; x += 0.5) { const P = prism(x, n); if (!P.tir) a.push([X(x), Y(P.d)]); } return a; };
      if (st.farb) { path(cur(NC.r), 'stroke:#d0342c;stroke-width:1.3'); path(cur(NC.b), 'stroke:#2f5fd0;stroke-width:1.3'); } else path(cur(NC.g), 'stroke:#2f6fae;stroke-width:1.8');
      s.el('circle', { cx: X(st.a), cy: Y(prism(st.a, NC.g).d), r: 3.5, style: 'fill:#c0392b' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'form', 'ap', 'achro', 's', 'kI', 'a', 'farb'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { spiegel: [V(2.3, 1.7, 3.3), V(0.5, 1.0, 0)], chrom: [V(0.9, 1.3, 2.4), V(1.0, 0.5, 0)], blende: [V(0.2, 1.5, 2.6), V(-0.4, 0.4, 0)], prisma: [V(0, 2.2, 1.3), V(0, 0.2, -0.05)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.spiegel[0], target: CAM.spiegel[1], fov: 40, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const lineOf = (pts, color, dashed, op) => { const g = new THREE.BufferGeometry().setFromPoints(pts); const m = dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.04, gapSize: 0.03 }) : new THREE.LineBasicMaterial(Object.assign({ color }, op ? { transparent: true, opacity: op } : {})); const l = new THREE.Line(g, m); if (dashed) l.computeLineDistances(); dyn.add(l); return l; };
  const lb = [0, 1, 2, 3, 4, 5].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  let mode0 = '', k0 = '';
  const COL = { r: 0xd0342c, g: 0x2f8f5b, b: 0x2f5fd0 };
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.form, st.ap, st.achro, st.s, st.kI, st.a, st.farb, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'spiegel') {
      const S = 0.012, Y0 = 1.05, Rm = RM * S, H = 82 * S;
      const prof = []; for (let i = 0; i <= 40; i++) { const h = i / 40 * H; const x = st.form === 'par' ? h * h / (2 * Rm) : Rm - Math.sqrt(Rm * Rm - h * h); prof.push(new THREE.Vector2(h, x)); }
      const mir = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), mat(0xc8d0da, { metalness: 0.8, roughness: 0.2, side: THREE.DoubleSide })); mir.rotation.z = -Math.PI / 2; mir.position.set(0, Y0, 0); dyn.add(mir);
      lineOf([V(-0.1, Y0, 0), V(1.5, Y0, 0)], 0x7f8c8d, true);
      const fp = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), mat(0xc0392b)); fp.position.set(50 * S, Y0, 0); dyn.add(fp); label(0, V(50 * S, Y0 - 0.12, 0), T(STR.F) + ' (50 cm)');
      label(1, V(0.1, Y0 + H + 0.05, 0), T(STR.formO[st.form]));
      if (!st.hide) for (let j = 0; j < 4; j++) { const ph = j / 4 * Math.PI * 2; for (let i = 1; i <= 4; i++) {
        const h = st.ap * i / 4, xm = st.form === 'par' ? h * h / (2 * RM) : RM - Math.sqrt(RM * RM - h * h);
        let nx, ny; if (st.form === 'par') { const l = Math.hypot(1, h / RM); nx = 1 / l; ny = -h / RM / l; } else { nx = (RM - xm) / RM; ny = -h / RM; }
        const dot = -nx, rx = -1 - 2 * dot * nx, ry = -2 * dot * ny, t = -h / ry * 1.35;
        const P = (x, y) => V(x * S, Y0 + y * Math.cos(ph) * S, y * Math.sin(ph) * S);
        lineOf([P(120, h), P(xm, h), P(xm + rx * t, h + ry * t)], [0xe0a030, 0xe08a3c, 0xd0602c, 0xc0392b][i - 1], false, 0.85); } }
    } else if (M === 'chrom') {
      const S = 0.02, Y0 = 0.5, X = mm => mm * S, EX = 20, h = 10;
      const lensProf = []; for (let i = 0; i <= 20; i++) { const r = i / 20 * 0.32; lensProf.push(new THREE.Vector2(r, 0.05 * (1 - (r / 0.32) ** 2) + 0.004)); }
      const lens = new THREE.Mesh(new THREE.LatheGeometry(lensProf.concat(lensProf.slice().reverse().map(v => new THREE.Vector2(v.x, -v.y))), 48), mat(0xcfe3f0, { transparent: true, opacity: 0.45, roughness: 0.1 })); lens.rotation.z = Math.PI / 2; lens.position.set(0, Y0, 0); dyn.add(lens);
      if (st.achro) { const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.03, 48), mat(0xd8c8f0, { transparent: true, opacity: 0.5 })); fl.rotation.z = Math.PI / 2; fl.position.set(0.07, Y0, 0); dyn.add(fl); }
      label(0, V(0, Y0 + 0.4, 0), T(STR.lens));
      const fs = c => 100 + (focal(c, st.achro) - 100) * EX, sx = 100 + (st.s - 100) * EX;
      const scr = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.5, 0.5), mat(0xf4f4f4, { transparent: true, opacity: 0.6 })); scr.position.set(X(sx) + 0.006, Y0, 0); dyn.add(scr); label(1, V(X(sx), Y0 + 0.3, 0), T(STR.screen));
      label(2, V(X(100), Y0 - 0.4, 0), T(STR.exag));
      if (!st.hide) ['r', 'g', 'b'].forEach(c => { const f = fs(c); for (let j = 0; j < 4; j++) { const ph = j / 4 * Math.PI * 2 + Math.PI / 4, cy = Math.cos(ph) * h * 1.6 * S, cz = Math.sin(ph) * h * 1.6 * S;
        const end = Math.max(sx, f + 8); const k = (end - 0) / f; lineOf([V(-0.6, Y0 + cy, cz), V(0, Y0 + cy, cz), V(X(end), Y0 + cy * (1 - k), cz * (1 - k))], COL[c], false, 0.9); }
        const r = Math.max(0.004, 1.6 * h * S * Math.abs(sx - f) / f), ring = new THREE.Mesh(new THREE.RingGeometry(Math.max(0, r - 0.006), r, 40), new THREE.MeshBasicMaterial({ color: COL[c], side: THREE.DoubleSide })); ring.rotation.y = Math.PI / 2; ring.position.set(X(sx) - 0.004, Y0, 0); dyn.add(ring); });
    } else if (M === 'blende') {
      const k = KS[st.kI], Y0 = 0.4, ap = 0.22 * 1.4 / k, SC = 0.55;
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.05, 40), mat(0xcfe3f0, { transparent: true, opacity: 0.4 })); lens.rotation.z = Math.PI / 2; lens.position.set(0, Y0, 0); dyn.add(lens);
      const iris = new THREE.Mesh(new THREE.RingGeometry(ap, 0.27, 40), mat(0x222222, { side: THREE.DoubleSide })); iris.rotation.y = Math.PI / 2; iris.position.set(0.04, Y0, 0); dyn.add(iris); label(0, V(0.04, Y0 + 0.32, 0), T(STR.iris) + ' f/' + N(k, 1));
      const sxs = 0.6, sen = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.3, 0.3), mat(0x2f3a4a)); sen.position.set(sxs + 0.01, Y0, 0); dyn.add(sen); label(1, V(sxs, Y0 + 0.22, 0), T(STR.sensor)); label(5, V(0.35, Y0 - 0.32, 0), T(STR.imgS));
      [[1500, 0xd0342c, 0.06], [2000, 0x2f8f5b, 0], [3000, 0x2f5fd0, -0.06]].forEach(([g, col, z], i) => {
        const x = -g / 1000 * SC, fig = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.18, 16), mat(col)); fig.position.set(x, Y0 - 0.09 + 0.09, z * 3); dyn.add(fig); label(2 + i, V(x, Y0 + 0.14, z * 3), (g === 1500 ? N(1.5, 1) : String(g / 1000)) + ' m');
        if (st.hide) return;
        const vx = sxs + (vImg(g) - vImg(2000)) * 0.9, src = V(x, Y0, z * 3);
        for (let j = 0; j < 8; j++) { const ph = j / 8 * Math.PI * 2, A = V(0.04, Y0 + ap * Math.cos(ph), ap * Math.sin(ph)), F = V(vx, Y0 + (z * 3) * -0.12, -(z * 3) * 0.12);
          const dir = F.clone().sub(A), t = (sxs - A.x) / dir.x, E = A.clone().add(dir.multiplyScalar(t)); lineOf([src, A, E], col, false, 0.55); } });
    } else {
      const L = 0.8, Y0 = 0.2, A = [0, 0.866 * L - 0.35], B = [-L / 2, -0.35], C = [L / 2, -0.35], P3 = (u, v, y = Y0) => V(u, y, -v);
      const shape = new THREE.Shape([new THREE.Vector2(A[0], A[1]), new THREE.Vector2(B[0], B[1]), new THREE.Vector2(C[0], C[1])]);
      const pr = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false }), mat(0xcfe3f0, { transparent: true, opacity: 0.35, roughness: 0.05, depthWrite: false })); pr.rotation.x = -Math.PI / 2; pr.position.y = Y0 - 0.15; dyn.add(pr);
      const rot = (d, ang) => [d[0] * Math.cos(ang * R) - d[1] * Math.sin(ang * R), d[0] * Math.sin(ang * R) + d[1] * Math.cos(ang * R)];
      const M1 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nIn1 = [0.866, -0.5], nOut2 = [0.866, 0.5];
      const ray = (n, col, op) => { const P = prism(st.a, n), din = rot(nIn1, st.a), dIn = rot(nIn1, P.b1);
        const ex = A[0] - C[0], ey = A[1] - C[1], det = dIn[0] * (-ey) - dIn[1] * (-ex), t = ((C[0] - M1[0]) * (-ey) - (C[1] - M1[1]) * (-ex)) / det, M2 = [M1[0] + dIn[0] * t, M1[1] + dIn[1] * t];
        lineOf([P3(M1[0] - din[0] * 0.9, M1[1] - din[1] * 0.9), P3(...M1), P3(...M2)], col, false, op);
        if (!P.tir) { const dOut = rot(nOut2, -P.a2); lineOf([P3(...M2), P3(M2[0] + dOut[0] * 1.0, M2[1] + dOut[1] * 1.0)], col, false, op); } return { M1, M2, din };
      };
      const r0 = ray(NC.g, st.farb ? 0xdddddd : 0xf0c040, 1);
      if (st.farb && !st.hide) { ray(NC.r, COL.r, 1); ray(NC.b, COL.b, 1); }
      const nrm = (p, n) => lineOf([P3(p[0] - n[0] * 0.25, p[1] - n[1] * 0.25, Y0 + 0.001), P3(p[0] + n[0] * 0.25, p[1] + n[1] * 0.25, Y0 + 0.001)], 0x7f8c8d, true);
      nrm(r0.M1, nIn1); nrm(r0.M2, nOut2);
      label(0, P3(M1[0] - r0.din[0] * 0.6, M1[1] - r0.din[1] * 0.6, Y0 + 0.05), 'α = ' + N(st.a, 0) + '°');
      if (!st.hide) { const P = prism(st.a, NC.g), dOut = rot(nOut2, -P.a2); label(1, P3(r0.M2[0] + dOut[0] * 0.7, r0.M2[1] + dOut[1] * 0.7, Y0 + 0.05), 'δ = ' + N(P.d, 1) + '°'); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.abbild3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
