/* Schwingungen & Wellen – Reflexion am Seilende, Brechung von Wasserwellen, Wellenpakete, Bahnen der Wasserteilchen (ES module).
   mode 'refl': rope of length L = 1, a Gaussian pulse (height 1, σ = 0.06) starts at x0 = 0.2 and runs right at v = 1.
       end 'fest' (fixed, reflected pulse inverted) or 'lose' (free ring on a rod, reflected pulse upright); image method:
       y = g(x − x0 − t) ∓ g(2L − x − x0 − t). t = 0 … 1.6 (step 0.05); the pulse centre hits the end at t = 0.8.
   mode 'brech': plane water waves (f = 5 Hz) cross from deep water h1 = 4 cm into shallow water h2 = 1 … 4 cm (step 0.5)
       at the angle a = 0 … 60° (step 5) to the normal of the step. Shallow-water speed c = √(g·h); sin b = sin a · c2/c1.
   mode 'paket': Gaussian wave packet (λ0 = 1, σ = 1.2) with dispersion ω ∝ k^n: med 'seil' n = 1 (vg = vp),
       'tief' deep water n = ½ (vg = vp/2), 'kap' capillary waves n = 3/2 (vg = 1.5 vp); vp = 1, t = 0 … 8 (step 0.5).
   mode 'bahn': water particles under a wave (λ = 1, amplitude 0.06 deep / 0.02 shallow, shallow view zoomed 2.5× over 0.4 λ). typ 'tief' (circles, radius e^(−k·z)) or 'flach'
       (h = λ/10, ellipses); phase ph = 0 … 1 (step 0.05) of one period.
   apply(cfg) keys: mode, end, t, a, h2, med, tp, typ, ph, hide, reset, locked
   seen: 'r:<end>:<t>' · 'b:<a>:<h2>' · 'g:<med>:<tp>' · 'o:<typ>:<ph>'
   Registers window.Sims.wellen3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
const STR = {
  end: L3('Seilende', '绳端', 'End of the rope'), endO: { fest: L3('festes Ende', '固定端', 'fixed end'), lose: L3('loses Ende', '自由端', 'free end') },
  t: L3('Zeit (Laufzeiten über die Seillänge)', '时间（以传过绳长的时间为单位）', 'Time (in travel times along the rope)'),
  a: L3('Einfallswinkel im tiefen Wasser (Grad)', '深水中的入射角（度）', 'Angle of incidence in deep water (degrees)'),
  h2: L3('Wassertiefe im flachen Teil (cm)', '浅水区水深（cm）', 'Water depth in the shallow part (cm)'),
  med: L3('Wellenart', '波的种类', 'Kind of wave'), medO: { seil: L3('Seilwelle', '绳波', 'rope wave'), tief: L3('Tiefwasserwelle', '深水波', 'deep-water wave'), kap: L3('Kapillarwelle', '毛细波', 'capillary wave') },
  tp: L3('Zeit', '时间', 'Time'),
  typ: L3('Wassertiefe', '水深', 'Water depth'), typO: { tief: L3('tief', '深水', 'deep'), flach: L3('flach (h = λ/10)', '浅水（h = λ/10）', 'shallow (h = λ/10)') },
  ph: L3('Phase (Anteil einer Periode)', '相位（周期的比例）', 'Phase (fraction of a period)'),
  roR: L3('{e} · t = {t} · Auslenkung am Seilende {y} · {s}', '{e} · t = {t} · 绳端位移 {y} · {s}', '{e} · t = {t} · displacement at the end of the rope {y} · {s}'),
  sIn: L3('der Puls läuft zum Ende hin', '脉冲向绳端传播', 'the pulse runs towards the end'), sAt: L3('der Puls wird gerade reflektiert', '脉冲正在被反射', 'the pulse is being reflected'),
  sBerg: L3('zurück läuft ein Wellenberg', '返回的是波峰', 'a crest runs back'), sTal: L3('zurück läuft ein Wellental', '返回的是波谷', 'a trough runs back'),
  roB: L3('tief 4 cm: c₁ = {c1} m/s, λ₁ = {l1} cm · flach {h} cm: c₂ = {c2} m/s, λ₂ = {l2} cm · Einfallswinkel {a}° → Brechungswinkel {b}°', '深 4 cm：c₁ = {c1} m/s，λ₁ = {l1} cm · 浅 {h} cm：c₂ = {c2} m/s，λ₂ = {l2} cm · 入射角 {a}° → 折射角 {b}°', 'deep 4 cm: c₁ = {c1} m/s, λ₁ = {l1} cm · shallow {h} cm: c₂ = {c2} m/s, λ₂ = {l2} cm · angle of incidence {a}° → angle of refraction {b}°'),
  roG: L3('{m}: Phasengeschwindigkeit v_p = 1 · Gruppengeschwindigkeit v_g = {g} · t = {t}: Gruppe bei x = {xg}, markierter Wellenkamm bei x = {xc}', '{m}：相速度 v_p = 1 · 群速度 v_g = {g} · t = {t}：波群在 x = {xg}，标记的波峰在 x = {xc}', '{m}: phase velocity v_p = 1 · group velocity v_g = {g} · t = {t}: group at x = {xg}, marked crest at x = {xc}'),
  roOt: L3('tiefes Wasser · Phase {p} · an der Oberfläche Kreise mit Radius {r0} λ · in der Tiefe λ/2 nur noch {q} % davon', '深水 · 相位 {p} · 水面处是半径 {r0} λ 的圆 · 在 λ/2 深处只剩其 {q} %', 'deep water · phase {p} · at the surface circles of radius {r0} λ · at depth λ/2 only {q} % of that'),
  roOf: L3('flaches Wasser · Phase {p} · an der Oberfläche Ellipsen ({a} λ waagerecht, {b} λ senkrecht) · am Boden nur hin und her ({c} λ waagerecht, 0 senkrecht)', '浅水 · 相位 {p} · 水面处是椭圆（水平 {a} λ，竖直 {b} λ）· 水底只有来回运动（水平 {c} λ，竖直 0）', 'shallow water · phase {p} · at the surface ellipses ({a} λ horizontal, {b} λ vertical) · at the bottom only back and forth ({c} λ horizontal, 0 vertical)'),
  tR: L3('Seil in der Seitenansicht', '绳的侧视图', 'Rope seen from the side'), tB: L3('Wellenfronten von oben', '俯视的波阵面', 'Wave fronts from above'), tG: L3('Wellenpaket', '波包', 'Wave packet'), tO: L3('Bahnen der Wasserteilchen', '水粒子的轨道', 'Paths of the water particles'),
  deep: L3('tief', '深水', 'deep'), shallow: L3('flach', '浅水', 'shallow'), group: L3('Gruppe', '波群', 'group'), crest: L3('Kamm', '波峰', 'crest'), wall: L3('Wand', '墙', 'wall'), ring: L3('Ring auf Stange', '套在杆上的环', 'ring on a rod'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
const g0 = x => Math.exp(-x * x / (2 * 0.06 * 0.06));
export const rope = (end, x, t) => g0(x - 0.2 - t) + (end === 'fest' ? -1 : 1) * g0(2 - x - 0.2 - t);
export const cS = h => Math.sqrt(9.81 * h / 100);
export const refr = (a, h2) => { const s = Math.sin(a * R) * cS(h2) / cS(4); return Math.asin(s) / R; };
const NE = { seil: 1, tief: 0.5, kap: 1.5 };
const KS = (() => { const a = []; for (let i = 0; i < 81; i++) a.push(2 * Math.PI * (0.55 + 0.9 * i / 80)); return a; })();
export function packet(med, x, t) { const n = NE[med], k0 = 2 * Math.PI, sk = 1 / 1.2; let s = 0, w = 0;
  for (const k of KS) { const amp = Math.exp(-((k - k0) ** 2) / (2 * sk * sk)), om = k0 * Math.pow(k / k0, n); s += amp * Math.cos(k * x - om * t); w += amp; } return s / w; }
export const vg = med => NE[med];
export const AMP = typ => typ === 'tief' ? 0.06 : 0.02;
export function orbit(typ, z) { const k = 2 * Math.PI, A = AMP(typ); if (typ === 'tief') { const r = A * Math.exp(-k * z); return [r, r]; }
  const h = 0.1, sh = Math.sinh(k * h); return [A * Math.cosh(k * (h - z)) / sh, A * Math.sinh(k * (h - z)) / sh]; }
const sg = (x, d) => (x < -0.5 * Math.pow(10, -d) ? '−' : '') + N(Math.abs(x), d);

function makeFlat(init) {
  const st = Object.assign({ mode: 'refl', end: 'fest', t: 0, a: 30, h2: 1, med: 'seil', tp: 0, typ: 'tief', ph: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.end = seg('end', ['fest', 'lose']); ctl.t = sl('t', 0, 1.6, 0.05, v => N(v, 2));
    ctl.a = sl('a', 0, 60, 5, v => N(v, 0) + '°'); ctl.h2 = sl('h2', 1, 4, 0.5, v => N(v, 1) + ' cm');
    ctl.med = seg('med', ['seil', 'tief', 'kap']); ctl.tp = sl('tp', 0, 8, 0.5, v => N(v, 1));
    ctl.typ = seg('typ', ['tief', 'flach']); ctl.ph = sl('ph', 0, 1, 0.05, v => N(v, 2));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ refl: ['end', 't'], brech: ['a', 'h2'], paket: ['med', 'tp'], bahn: ['typ', 'ph'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'refl') { see(`r:${st.end}:${st.t}`); const yE = rope(st.end, 1, st.t), s = st.t < 0.65 ? STR.sIn : st.t <= 0.95 ? STR.sAt : st.end === 'fest' ? STR.sTal : STR.sBerg;
      ro = T(STR.roR).replace('{e}', T(STR.endO[st.end])).replace('{t}', N(st.t, 2)).replace('{y}', sg(yE, 2)).replace('{s}', T(s)); }
    else if (M === 'brech') { see(`b:${st.a}:${st.h2}`); const c1 = cS(4), c2 = cS(st.h2);
      ro = T(STR.roB).replace('{c1}', N(c1, 2)).replace('{l1}', N(c1 * 20, 1)).replace('{h}', N(st.h2, 1)).replace('{c2}', N(c2, 2)).replace('{l2}', N(c2 * 20, 1)).replace('{a}', N(st.a, 0)).replace('{b}', N(refr(st.a, st.h2), 1)); }
    else if (M === 'paket') { see(`g:${st.med}:${st.tp}`);
      ro = T(STR.roG).replace('{m}', T(STR.medO[st.med])).replace('{g}', N(vg(st.med), 1)).replace('{t}', N(st.tp, 1)).replace('{xg}', N(vg(st.med) * st.tp, 1)).replace('{xc}', N(st.tp, 1)); }
    else { see(`o:${st.typ}:${st.ph}`); const s0 = orbit(st.typ, 0), sb = orbit(st.typ, 0.1);
      ro = st.typ === 'tief' ? T(STR.roOt).replace('{p}', N(st.ph, 2)).replace('{r0}', N(s0[1], 2)).replace('{q}', N(orbit('tief', 0.5)[1] / s0[1] * 100, 0))
        : T(STR.roOf).replace('{p}', N(st.ph, 2)).replace('{a}', N(s0[0], 3)).replace('{b}', N(s0[1], 3)).replace('{c}', N(sb[0], 3)); }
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
    if (M === 'refl') {
      title('tR'); const X = x => 30 + x * 270, Y = y => 95 - y * 30; line(X(0), Y(0), X(1), Y(0), 'stroke:var(--muted);stroke-width:0.5;stroke-dasharray:2 2');
      line(X(1), 30, X(1), 160, `stroke:var(--text);stroke-width:${st.end === 'fest' ? 4 : 1.5}`); tx(X(1) + 4, 30, T(STR.endO[st.end]), 7.5, 'start');
      if (st.hide) return; const a = []; for (let x = 0; x <= 1.0001; x += 0.004) a.push([X(x), Y(rope(st.end, x, st.t))]); path(a, 'stroke:#c0392b;stroke-width:2');
    } else if (M === 'brech') {
      title('tB'); const cx = 170, cy = 92, S = 3.2, b = refr(st.a, st.h2), l1 = cS(4) * 20, l2 = cS(st.h2) * 20;
      s.el('rect', { x: 30, y: 22, width: cx - 30, height: 140, style: 'fill:#2f6fae;fill-opacity:0.25' }); s.el('rect', { x: cx, y: 22, width: 140, height: 140, style: 'fill:#9fc4ef;fill-opacity:0.25' });
      tx(40, 32, T(STR.deep) + ' 4 cm', 7.5, 'start'); tx(300, 32, T(STR.shallow) + ' ' + N(st.h2, 1) + ' cm', 7.5, 'end');
      if (st.hide) return;
      const ca = Math.cos(st.a * R), sa = Math.sin(st.a * R), cb = Math.cos(b * R), sb = Math.sin(b * R);
      for (let n = -14; n <= 14; n++) { const p1 = [], p2 = [];
        for (let zz = -22; zz <= 22; zz += 0.5) { const x1 = (n * l1 - zz * sa) / ca, x2 = (n - zz * sa / l1) * l2 / cb;
          if (x1 <= 0 && x1 > -44) p1.push([cx + x1 * S, cy - zz * S]); if (x2 >= 0 && x2 < 44) p2.push([cx + x2 * S, cy - zz * S]); }
        if (p1.length > 1) path(p1, 'stroke:#9fd0ff;stroke-width:1.3'); if (p2.length > 1) path(p2, 'stroke:#9fd0ff;stroke-width:1.3'); }
      line(cx - 40 * ca, cy + 40 * sa, cx, cy, 'stroke:#ff6b5b;stroke-width:2'); line(cx, cy, cx + 40 * cb, cy - 40 * sb, 'stroke:#ff6b5b;stroke-width:2');
      line(cx, 22, cx, 162, 'stroke:var(--text);stroke-width:0.8;stroke-dasharray:3 2');
    } else if (M === 'paket') {
      title('tG'); const X = x => 20 + (x + 3) / 17 * 300, Y = y => 92 - y * 45; line(20, 92, 320, 92, 'stroke:var(--muted);stroke-width:0.5');
      [0, 4, 8, 12].forEach(x => tx(X(x), 160, 'x = ' + N(x, 0), 7));
      if (st.hide) return; const a = []; for (let x = -3; x <= 14; x += 0.02) a.push([X(x), Y(packet(st.med, x, st.tp))]); path(a, 'stroke:#2f6fae;stroke-width:1.4');
      const xg = vg(st.med) * st.tp, xc = st.tp; line(X(xg), 30, X(xg), 150, 'stroke:#2f8f5b;stroke-dasharray:3 2'); tx(X(xg), 28, T(STR.group), 7.5, 'middle', '#2f8f5b', 600);
      if (xc <= 14) { s.el('circle', { cx: X(xc), cy: Y(packet(st.med, xc, st.tp)), r: 3.5, style: 'fill:#c0392b' }); tx(X(xc), 146, T(STR.crest), 7.5, 'middle', '#c0392b', 600); }
    } else {
      const deep = st.typ === 'tief', F = deep ? 220 : 550, xe = deep ? 1 : 0.4, X = x => 60 + x * F, Y = z => 40 + z * F, depth = deep ? 0.5 : 0.1, A = AMP(st.typ);
      title('tO'); s.el('rect', { x: 60, y: Y(depth), width: xe * F, height: 4, style: 'fill:#8a6d3b' });
      const ph = st.ph * 2 * Math.PI, surf = []; for (let x = 0; x <= xe + 0.0001; x += 0.005) surf.push([X(x), Y(-A * Math.cos(2 * Math.PI * x - ph))]); path(surf, 'stroke:#2f6fae;stroke-width:1.6');
      const zs = deep ? [0, 0.1, 0.2, 0.3, 0.4] : [0, 0.05, 0.095], xs = deep ? [0, 0.25, 0.5, 0.75] : [0.05, 0.15, 0.25, 0.35];
      zs.forEach(z => xs.forEach(x0 => { const [rx, ry] = orbit(st.typ, z);
        if (!st.hide) s.el('ellipse', { cx: X(x0), cy: Y(z), rx: Math.max(0.3, rx * F), ry: Math.max(0.3, ry * F), style: 'fill:none;stroke:var(--muted);stroke-width:0.5' });
        if (!st.hide) { const th = 2 * Math.PI * x0 - ph; s.el('circle', { cx: X(x0) - rx * F * Math.sin(th), cy: Y(z) - ry * F * Math.cos(th), r: 2.2, style: 'fill:#c0392b' }); } }));
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'end', 't', 'a', 'h2', 'med', 'tp', 'typ', 'ph'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { refl: [V(0.2, 1.0, 2.1), V(0.1, 0.55, 0)], brech: [V(0, 2.0, 1.05), V(0, 0.15, -0.05)], paket: [V(0.2, 1.1, 2.3), V(0.2, 0.45, 0)], bahn: [V(0, 0.9, 1.9), V(0, 0.5, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.refl[0], target: CAM.refl[1], fov: 38, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  let mode0 = '', k0 = '', anim = null, clock = 0;
  bench.onFrame(dt => { clock += dt || 0.016; if (anim) anim(clock); });
  function waterGrid(w, d, nx, nz, color) { const g = new THREE.PlaneGeometry(w, d, nx, nz); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.15, metalness: 0.2, side: THREE.DoubleSide })); dyn.add(m); return m; }
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.end, st.t, st.a, st.h2, st.med, st.tp, st.typ, st.ph, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false)); anim = null;
    if (M === 'refl') {
      const S = 1.4, x0 = -0.6, Y0 = 0.55, A = 0.2, pts = [];
      for (let x = 0; x <= 1.0001; x += 0.005) pts.push(V(x0 + x * S, Y0 + (st.hide ? 0 : rope(st.end, x, st.t)) * A, 0));
      dyn.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 300, 0.012, 8, false), mat(0xc0392b)));
      const xe = x0 + S, yE = Y0 + (st.hide ? 0 : rope(st.end, 1, st.t)) * A;
      if (st.end === 'fest') { const w = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.4), mat(0x9aa0a6)); w.position.set(xe + 0.03, Y0, 0); dyn.add(w); label(0, V(xe + 0.03, Y0 + 0.34, 0), T(STR.wall)); }
      else { const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.7, 10), mat(0x7f8c8d, { metalness: 0.5 })); rod.position.set(xe, Y0, 0); dyn.add(rod);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.007, 8, 20), mat(0x2c3e50)); ring.rotation.x = Math.PI / 2; ring.position.set(xe, yE, 0); dyn.add(ring); label(0, V(xe, Y0 + 0.4, 0), T(STR.ring)); }
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), mat(0xd9b38c)); hand.position.set(x0 - 0.03, Y0, 0); dyn.add(hand);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, Y0, 10), mat(0x7f8c8d)); post.position.set(x0 - 0.03, Y0 / 2, 0); dyn.add(post);
    } else if (M === 'brech') {
      const W = 1.6, D = 1.2, nx = 120, nz = 90, l1 = cS(4) * 20, l2 = cS(st.h2) * 20, b = refr(st.a, st.h2), sa = Math.sin(st.a * R), ca = Math.cos(st.a * R), cb = Math.cos(b * R), sc = 1.6 / 60;
      const deep = new THREE.Mesh(new THREE.BoxGeometry(W / 2, 0.04, D), mat(0x3d5f80)); deep.position.set(-W / 4, 0.02, 0); dyn.add(deep);
      const hS = 0.2 - 0.04 * st.h2, sh = new THREE.Mesh(new THREE.BoxGeometry(W / 2, hS, D), mat(0xc9b48a)); sh.position.set(W / 4, hS / 2, 0); dyn.add(sh);
      const wg = waterGrid(W, D, nx, nz, 0x2f6fae); wg.position.y = 0.2; const pos = wg.geometry.attributes.position;
      label(0, V(-W / 4, 0.36, -D / 2), T(STR.deep) + ' 4 cm'); label(1, V(W / 4, 0.36, -D / 2), T(STR.shallow) + ' ' + N(st.h2, 1) + ' cm');
      const k1 = 2 * Math.PI / l1, k2 = 2 * Math.PI / l2, kz = k1 * sa, k2x = k2 * cb, k1x = k1 * ca;
      anim = st.hide ? null : tt => { const w = 2 * Math.PI * 0.6 * tt; for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / sc, z = -pos.getZ(i) / sc, phs = (x < 0 ? k1x * x : k2x * x) + kz * z - w;
          pos.setY(i, 0.02 * Math.cos(phs) * (x < 0 ? 1 : Math.sqrt(4 / st.h2) ** 0.5)); } pos.needsUpdate = true; wg.geometry.computeVertexNormals(); };
      if (anim) anim(clock);
    } else if (M === 'paket') {
      const W = 1.8, x0 = -0.75, sx = W / 17, nx = 340, g = new THREE.PlaneGeometry(W, 0.3, nx, 2); g.rotateX(-Math.PI / 2);
      const pos = g.attributes.position; for (let i = 0; i < pos.count; i++) { const x = (pos.getX(i) + W / 2) / sx - 3; pos.setY(i, st.hide ? 0 : packet(st.med, x, st.tp) * 0.11); } g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x6fa8dc, roughness: 0.35, side: THREE.DoubleSide })); m.position.set(x0 + W / 2, 0.45, 0); dyn.add(m);
      const tank = new THREE.Mesh(new THREE.BoxGeometry(W, 0.42, 0.32), new THREE.MeshPhysicalMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false })); tank.position.set(x0 + W / 2, 0.24, 0); dyn.add(tank);
      if (!st.hide) { const xg = vg(st.med) * st.tp, xc = st.tp, X = x => x0 + (x + 3) * sx;
        const gm = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.3, 8), mat(0x2f8f5b)); gm.position.set(X(xg), 0.6, 0); dyn.add(gm); label(0, V(X(xg), 0.78, 0), T(STR.group));
        if (xc <= 14) { const cm = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 8), mat(0xc0392b)); cm.position.set(X(xc), 0.45 + packet(st.med, xc, st.tp) * 0.11 + 0.01, 0.16); dyn.add(cm); label(1, V(X(xc), 0.52, 0.16), T(STR.crest)); } }
    } else {
      const deep = st.typ === 'tief', W = 1.2, S = deep ? 1.2 : 3, Y0 = 0.85, depth = deep ? 0.5 : 0.1, ph = st.ph * 2 * Math.PI, A = AMP(st.typ), xm = deep ? 0.5 : 0.2;
      const bot = new THREE.Mesh(new THREE.BoxGeometry(W, 0.04, 0.3), mat(0x8a6d3b)); bot.position.set(0, Y0 - depth * S - 0.02, 0); dyn.add(bot);
      const g = new THREE.PlaneGeometry(W, 0.3, 120, 1); g.rotateX(-Math.PI / 2); const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / S + xm; pos.setY(i, A * S * Math.cos(2 * Math.PI * x - ph)); } g.computeVertexNormals();
      const sf = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x6fa8dc, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false })); sf.position.y = Y0; dyn.add(sf);
      const zs = deep ? [0, 0.1, 0.2, 0.3, 0.4] : [0, 0.05, 0.095], xs = deep ? [0, 0.25, 0.5, 0.75] : [0.05, 0.15, 0.25, 0.35];
      zs.forEach(z => xs.forEach(x0 => { const [rx, ry] = orbit(st.typ, z), cx = (x0 - xm) * S, cy = Y0 - z * S;
        if (st.hide) return; const curve = new THREE.EllipseCurve(0, 0, Math.max(0.002, rx * S), Math.max(0.002, ry * S)); const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)), new THREE.LineBasicMaterial({ color: 0x555555 })); ln.position.set(cx, cy, 0.16); dyn.add(ln);
        if (!st.hide) { const th = 2 * Math.PI * x0 - ph, p = new THREE.Mesh(new THREE.SphereGeometry(deep ? 0.014 : 0.018, 10, 8), mat(0xc0392b)); p.position.set(cx - rx * S * Math.sin(th), cy + ry * S * Math.cos(th), 0.16); dyn.add(p); } }));
      label(0, V(0, Y0 - depth * S - 0.1, 0.16), (st.typ === 'tief' ? '' : 'h = λ/10'));
      if (st.typ === 'tief') lb[0].show(false);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.wellen3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
