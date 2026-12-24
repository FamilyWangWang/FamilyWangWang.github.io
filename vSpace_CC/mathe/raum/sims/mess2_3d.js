/* Messen, Drehen, Abrollen, Zählen (Kl. 7–10).
   mode 'verdr': 100-mL measuring cylinder with W mL water; object obj ('stein' 23 cm³, 'quader' 2 × 3 × 4 cm = 24 cm³, 'kugel' r = 2 cm ≈ 33,5 cm³);
       rein: object submerged → level W + V (overflow above 100 mL).
   mode 'bemalt': a cube of edge w (2…6) painted on the outside and cut into w³ unit cubes; sel ('alle', '3', '2', '1', '0') shows the cubes with that many painted faces:
       3 faces: 8 · 2 faces: 12(w − 2) · 1 face: 6(w − 2)² · 0 faces: (w − 2)³.
   mode 'umfang': wheel of diameter d (cm) rolled n turns: distance n · π · d.
   mode 'schloss': lock with n rings of k symbols: k^n combinations; trying one every 2 s.
   apply(cfg) keys: mode, obj, W, rein, w, sel, d, n, ringe, k, hide, reset, locked
   seen: 'v:<obj>:<W>:<0|1>' · 'b:<w>:<sel>' · 'u:<d>:<n>' · 's:<ringe>:<k>'
   Registers window.Sims.mess2_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const rd = (x, d) => Math.round(x * 10 ** d) / 10 ** d, f1 = x => { const r = rd(x, 1); return N(r, Number.isInteger(r) ? 0 : 1); };
export const OBJV = { stein: 23, quader: 24, kugel: 4 / 3 * Math.PI * 8 };
export const paint = w => ({ 3: 8, 2: 12 * (w - 2), 1: 6 * (w - 2) ** 2, 0: (w - 2) ** 3 });
const faces = (w, i, j, k) => [i, j, k].filter(x => x === 0 || x === w - 1).length;
const STR = {
  obj: L3('Gegenstand', '物体', 'Object'), objO: { stein: L3('Stein', '石块', 'Stone'), quader: L3('Quader 2 × 3 × 4 cm', '长方体 2 × 3 × 4 cm', 'Cuboid 2 × 3 × 4 cm'), kugel: L3('Kugel r = 2 cm', '球 r = 2 cm', 'Sphere r = 2 cm') },
  W: L3('Wasser im Messzylinder', '量筒中的水', 'Water in the measuring cylinder'), rein: L3('Gegenstand eintauchen', '把物体浸入水中', 'Submerge the object'),
  w: L3('Kantenlänge (Würfelchen)', '棱长（小正方体个数）', 'Edge length (small cubes)'),
  sel: L3('Anzeigen', '显示', 'Show'), selO: { alle: L3('alle', '全部', 'all'), 3: L3('3 Flächen', '3 个面', '3 faces'), 2: L3('2 Flächen', '2 个面', '2 faces'), 1: L3('1 Fläche', '1 个面', '1 face'), 0: L3('unbemalt', '未涂色', 'unpainted') },
  d: L3('Raddurchmesser', '车轮直径', 'Wheel diameter'), n: L3('Umdrehungen', '转数', 'Turns'),
  ringe: L3('Anzahl der Ringe', '转轮个数', 'Number of rings'), k: L3('Zeichen pro Ring', '每个转轮的字符数', 'Symbols per ring'),
  roV: L3('Wasserstand {a} mL → {b} mL · Volumen des Gegenstands {v} cm³', '水位 {a} mL → {b} mL · 物体体积 {v} cm³', 'Water level {a} mL → {b} mL · volume of the object {v} cm³'),
  roV0: L3('Wasserstand {a} mL', '水位 {a} mL', 'Water level {a} mL'), ueber: L3(' · Der Zylinder läuft über!', ' · 量筒溢出来了！', ' · The cylinder overflows!'),
  roB: L3('{w} × {w} × {w} = {t} Würfelchen · 3 Flächen bemalt: {a} · 2 Flächen: {b} · 1 Fläche: {c} · unbemalt: {e}', '{w} × {w} × {w} = {t} 个小正方体 · 3 面涂色：{a} · 2 面：{b} · 1 面：{c} · 未涂色：{e}', '{w} × {w} × {w} = {t} small cubes · 3 faces painted: {a} · 2 faces: {b} · 1 face: {c} · unpainted: {e}'),

  roU: L3('d = {d} cm · Umfang U = π · d = {U} cm · {n} Umdrehungen → {s} m', 'd = {d} cm · 周长 U = π · d = {U} cm · {n} 圈 → {s} m', 'd = {d} cm · circumference U = π · d = {U} cm · {n} turns → {s} m'),
  roS: L3('{k} Zeichen, {n} Ringe: {k}^{n} = {c} Kombinationen · alle ausprobieren (2 s je Versuch): {t}', '{k} 个字符，{n} 个转轮：{k}^{n} = {c} 种组合 · 全部试一遍（每次 2 s）：{t}', '{k} symbols, {n} rings: {k}^{n} = {c} combinations · trying all (2 s each): {t}'),
  tV: L3('Wasserstand im Messzylinder', '量筒中的水位', 'Water level in the measuring cylinder'), tR: L3('Anzahl der Würfelchen nach bemalten Flächen', '按涂色面数统计的小正方体个数', 'Number of small cubes by painted faces'),
  tU: L3('Abgerollter Weg', '滚过的距离', 'Distance rolled'), tS: L3('Baumdiagramm der ersten Ringe', '前几个转轮的树状图', 'Tree diagram of the first rings'),
  vorher: L3('vorher', '之前', 'before'), nachher: L3('nachher', '之后', 'after'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const tFmt = s => s < 120 ? N(Math.round(s), 0) + ' s' : s < 7200 ? N(Math.round(s / 60), 0) + ' min' : N(rd(s / 3600, 1), Number.isInteger(rd(s / 3600, 1)) ? 0 : 1) + ' h';

function makeFlat(init) {
  const st = Object.assign({ mode: 'verdr', obj: 'stein', W: 50, rein: false, w: 3, sel: 'alle', d: 60, n: 0, ringe: 3, k: 10, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: lab ? () => lab(o) : () => T(STR[k + 'O'][o]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.obj = sg('obj', ['stein', 'quader', 'kugel']); ctl.W = sl('W', 20, 80, 10, v => N(v, 0) + ' mL');
    ctl.rein = Controls.toggle({ label: () => T(STR.rein), value: st.rein, onChange: guard('rein', v => { st.rein = !!v; }) });
    ctl.w = sl('w', 2, 6, 1, v => N(v, 0)); ctl.sel = sg('sel', ['alle', '3', '2', '1', '0']);
    ctl.d = sl('d', 20, 80, 10, v => N(v, 0) + ' cm'); ctl.n = sl('n', 0, 3, 0.25, v => N(v, 2));
    ctl.ringe = sg('ringe', [2, 3, 4, 5], o => N(o, 0)); ctl.k = sg('k', [4, 6, 10], o => N(o, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ verdr: ['obj', 'W', 'rein'], bemalt: ['w', 'sel'], umfang: ['d', 'n'], schloss: ['ringe', 'k'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'verdr') { see(`v:${st.obj}:${st.W}:${st.rein ? 1 : 0}`); const V = OBJV[st.obj], b = st.W + V;
      ro = st.rein ? T(STR.roV).replace('{a}', N(st.W, 0)).replace('{b}', f1(Math.min(100, b))).replace('{v}', f1(V)) + (b > 100 ? T(STR.ueber) : '') : T(STR.roV0).replace('{a}', N(st.W, 0)); }
    else if (Mo === 'bemalt') { see(`b:${st.w}:${st.sel}`); const P = paint(st.w);
      ro = T(STR.roB).replace(/\{w\}/g, N(st.w, 0)).replace('{t}', N(st.w ** 3, 0)).replace('{a}', N(P[3], 0)).replace('{b}', N(P[2], 0)).replace('{c}', N(P[1], 0)).replace('{e}', N(P[0], 0)); }
    else if (Mo === 'umfang') { see(`u:${st.d}:${st.n}`); ro = T(STR.roU).replace('{d}', N(st.d, 0)).replace('{U}', f1(Math.PI * st.d)).replace('{n}', N(st.n, 2)).replace('{s}', N(rd(st.n * Math.PI * st.d / 100, 2), 2)); }
    else { see(`s:${st.ringe}:${st.k}`); const c = st.k ** st.ringe; ro = T(STR.roS).replace(/\{k\}/g, N(st.k, 0)).replace(/\{n\}/g, N(st.ringe, 0)).replace('{c}', N(c, 0)).replace('{t}', tFmt(2 * c)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ verdr: 'tV', bemalt: 'tR', umfang: 'tU', schloss: 'tS' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'verdr') {
      const cyl = (x, lev, lab, q) => { s.el('rect', { x: x - 20, y: 30, width: 40, height: 120, style: 'fill:none;stroke:var(--muted)' });
        if (lev !== null) s.el('rect', { x: x - 20, y: 150 - Math.min(100, lev) * 1.2, width: 40, height: Math.min(100, lev) * 1.2, style: 'fill:#4aa0d8;opacity:0.55' });
        [20, 40, 60, 80, 100].forEach(m => { line(x + 20, 150 - m * 1.2, x + 26, 150 - m * 1.2, 'stroke:var(--muted)'); tx(x + 28, 153 - m * 1.2, N(m, 0), 6.5, 'start'); });
        tx(x, 164, lab, 7.5); if (q) tx(x, 100, '?', 16, 'middle', 'var(--text)', 700); };
      cyl(110, st.W, T(STR.vorher)); cyl(230, st.hide ? null : st.W + (st.rein ? OBJV[st.obj] : 0), T(STR.nachher), st.hide);
    } else if (Mo === 'bemalt') {
      const P = paint(st.w), mx = Math.max(8, P[0], P[1], P[2]), x0 = 60, y0 = 135, H = 95, cols = { 3: '#c0392b', 2: '#e67e22', 1: '#f1c40f', 0: '#9aa3ab' };
      line(x0 - 10, y0, 320, y0, 'stroke:var(--muted)');
      ['3', '2', '1', '0'].forEach((k, i) => { const x = x0 + i * 65, h = st.hide ? 0 : P[k] / mx * H, on = st.sel === 'alle' || st.sel === k;
        s.el('rect', { x, y: y0 - h, width: 40, height: h, style: `fill:${cols[k]};opacity:${on ? 0.9 : 0.3}` });
        tx(x + 20, y0 + 12, T(STR.selO[k]), 7.5); tx(x + 20, y0 + 22, st.hide ? '' : ['8', '12 · (n − 2)', '6 · (n − 2)²', '(n − 2)³'][i], 7);
        tx(x + 20, y0 - h - 4, st.hide ? '?' : N(P[k], 0), 9, 'middle', 'var(--text)', 700); });
    } else if (Mo === 'umfang') {
      const x0 = 30, y0 = 120, sc = st.n * Math.PI * st.d > 600 ? 0.36 : 0.45, D = st.d * sc, dist = st.n * Math.PI * st.d * sc;
      line(10, y0, 330, y0, 'stroke:var(--muted)');
      for (let m = 0; m <= (sc < 0.4 ? 8 : 6); m++) { const x = x0 + m * 100 * sc; line(x, y0, x, y0 + 5, 'stroke:var(--muted)'); tx(x, y0 + 14, N(m, 0) + ' m', 7); }
      const cx = x0 + (st.hide ? 0 : dist); s.el('circle', { cx, cy: y0 - D / 2, r: D / 2, style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      if (!st.hide && dist > 0) { s.el('rect', { x: x0, y: y0 - 3, width: dist, height: 3, style: 'fill:#d0632c' }); tx(x0 + dist, y0 - D - 6, N(rd(st.n * Math.PI * st.d / 100, 2), 2) + ' m', 8, 'middle', 'var(--text)', 700); }
      if (st.hide) tx(200, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else {
      const k = st.k, n = Math.min(2, st.ringe), lev = [40, 95, 150];
      s.el('circle', { cx: 170, cy: 28, r: 3, style: 'fill:var(--text)' });
      const kids = [];
      for (let i = 0; i < k; i++) { const x = 30 + (i + 0.5) * 280 / k; line(170, 28, x, lev[1] - 30, 'stroke:var(--muted)'); kids.push(x); tx(x, lev[1] - 22, N(i, 0), 6.5); }
      if (n >= 2) kids.forEach(x => { for (let j = 0; j < k; j++) line(x, lev[1] - 18, x - 12 + 24 * (j + 0.5) / k, lev[1] + 20, 'stroke:var(--muted);opacity:0.5'); });
      if (!st.hide) tx(170, 150, N(k, 0) + ' · ' + N(k, 0) + (st.ringe > 2 ? ' · …' : '') + ' = ' + N(k ** st.ringe, 0), 9, 'middle', 'var(--text)', 700);
      else tx(170, 150, '?', 14, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'obj', 'W', 'rein', 'w', 'sel', 'd', 'n', 'ringe', 'k'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { verdr: [V3(0.2, 0.32, 0.62), V3(0, 0.16, 0)], bemalt: [V3(0.32, 0.3, 0.42), V3(0, 0.08, 0)], umfang: [V3(0.42, 0.35, 0.95), V3(0.42, 0.05, 0)], schloss: [V3(0.08, 0.15, 0.25), V3(0, 0.1, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.verdr[0], target: CAM.verdr[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.obj, st.W, st.rein, st.w, st.sel, st.d, st.n, st.ringe, st.k, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'verdr') {
      const R = 0.035, hm = 0.0024, base = 0.01, V = OBJV[st.obj], lev = st.W + (st.rein && !st.hide ? V : 0), H = 100 * hm;
      add(new THREE.CylinderGeometry(R, R, H + 0.02, 40, 1, true), glass(), 0, base + (H + 0.02) / 2, 0); add(new THREE.CylinderGeometry(0.05, 0.05, base, 32), mat(0x3a3f46), 0, base / 2, 0);
      for (let m = 10; m <= 100; m += 10) add(new THREE.BoxGeometry(0.012, 0.0012, 0.001), mat(0x333333), 0, base + m * hm, R + 0.001);
      add(new THREE.CylinderGeometry(R * 0.96, R * 0.96, Math.min(100, lev) * hm, 40), mat(0x4aa0d8, { transparent: true, opacity: 0.45, depthWrite: false }), 0, base + Math.min(100, lev) * hm / 2, 0);
      if (lev > 100) add(new THREE.CylinderGeometry(0.06, 0.06, 0.002, 32), mat(0x4aa0d8, { transparent: true, opacity: 0.5 }), 0, 0.001, 0);
      const y = st.rein ? base + 0.03 : base + H + 0.06, m2 = mat(0x8a7f70, { roughness: 0.95 });
      if (st.obj === 'stein') add(new THREE.DodecahedronGeometry(0.018, 0), m2, 0, y, 0).scale.set(1.1, 0.8, 0.9);
      else if (st.obj === 'quader') add(new THREE.BoxGeometry(0.016, 0.032, 0.024), mat(0xc49a5a), 0, y, 0);
      else add(new THREE.SphereGeometry(0.022, 24, 16), mat(0xb0b6bd, { metalness: 0.6, roughness: 0.3 }), 0, y, 0);
      label(0, V3(R + 0.05, base + Math.min(100, lev) * hm, 0), st.hide && st.rein ? '? mL' : f1(Math.min(100, lev)) + ' mL');
    } else if (Mo === 'bemalt') {
      const w = st.w, e = 0.16 / w, gap = st.sel === 'alle' ? 0.002 : e * 0.35, step = e + gap, off = (w - 1) / 2, cols = { 3: 0xc0392b, 2: 0xe67e22, 1: 0xf1c40f, 0: 0x9aa3ab };
      const geo = new THREE.BoxGeometry(e, e, e), ms = {}; [0, 1, 2, 3].forEach(c => { ms[c] = mat(cols[c]); ms['g' + c] = mat(cols[c], { transparent: true, opacity: 0.08, depthWrite: false }); });
      for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) { const f = faces(w, i, j, k), on = st.sel === 'alle' || String(f) === st.sel;
        add(geo, on ? ms[f] : ms['g' + f], (i - off) * step, 0.01 + e / 2 + j * step, (k - off) * step); }
      label(0, V3(0, 0.02 + w * step + 0.02, 0), N(w, 0) + ' × ' + N(w, 0) + ' × ' + N(w, 0));
    } else if (Mo === 'umfang') {
      const sc = 0.0015, R = st.d / 2 * sc * 10 / 10 * 1, dist = st.hide ? 0 : st.n * Math.PI * st.d * sc;
      add(new THREE.BoxGeometry(1.2, 0.004, 0.15), mat(0x9a8a70, { roughness: 0.9 }), 0.5, -0.002, 0);
      for (let m = 0; m <= 6; m++) { add(new THREE.BoxGeometry(0.002, 0.003, 0.06), mat(0x333333), m * 100 * sc, 0.002, 0.05); if (m % 2 === 0) label(m / 2, V3(m * 100 * sc, 0, 0.08), N(m, 0) + ' m'); }
      const wheel = new THREE.Group(); wheel.position.set(dist, R, 0); wheel.rotation.z = -dist / R; dyn.add(wheel);
      add(new THREE.TorusGeometry(R, 0.004, 10, 48), mat(0x222222), 0, 0, 0, wheel); add(new THREE.CircleGeometry(R * 0.98, 48), mat(0xdddddd, { side: THREE.DoubleSide, transparent: true, opacity: 0.4 }), 0, 0, 0, wheel);
      add(new THREE.BoxGeometry(0.006, R * 0.9, 0.006), mat(0xd0632c), 0, R * 0.45, 0.002, wheel);
      if (dist > 0) add(new THREE.BoxGeometry(dist, 0.003, 0.012), mat(0xd0632c), dist / 2, 0.002, 0.01);
    } else {
      const n = st.ringe, w = 0.02;
      add(new THREE.BoxGeometry(n * w + 0.03, 0.05, 0.03), mat(0x9a9fa6, { metalness: 0.7, roughness: 0.35 }), 0, 0.1, -0.02);
      add(new THREE.TorusGeometry(0.03, 0.005, 10, 32, Math.PI), mat(0xb8bdc4, { metalness: 0.8, roughness: 0.25 }), 0, 0.125, -0.02);
      const t0 = Date.now() / 1000;
      for (let i = 0; i < n; i++) { const g = new THREE.Group(); g.position.set((i - (n - 1) / 2) * w, 0.1, 0); dyn.add(g);
        const c = add(new THREE.CylinderGeometry(0.016, 0.016, w * 0.85, st.k * 2), mat(0x2f6fae, { metalness: 0.4 }), 0, 0, 0, g); c.rotation.z = Math.PI / 2;
        for (let j = 0; j < st.k; j++) { const a = j / st.k * 2 * Math.PI; add(new THREE.BoxGeometry(w * 0.86, 0.0015, 0.002), mat(0xffffff), 0, 0.0162 * Math.cos(a), 0.0162 * Math.sin(a), g).rotation.x = -a; }
        g.rotation.x = ((i * 7 + Math.floor(t0)) % st.k) / st.k * 2 * Math.PI; }
      label(0, V3(0, 0.15, 0), N(st.k, 0) + '⁰¹²³⁴⁵⁶'[n] + (st.hide ? '' : ' = ' + N(st.k ** n, 0)));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mess2_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
