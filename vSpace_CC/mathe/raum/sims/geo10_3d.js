/* Geometrie 10 (Kl. 8–10): Rohr, Parabolschüssel, zentrische Streckung, Sterngrößen.
   mode 'rohr': outer radius R 2–10 cm (0.5), wall w 0.1–1.5 cm (0.1), length 100 cm; V_mat = π(R² − (R−w)²)·100, V_in = π(R−w)²·100.
   mode 'schale': diameter D 30–120 cm (5), focal length f 20–60 cm (5); depth t = r²/(4f), volume = π r⁴/(8f) (half the cylinder).
   mode 'streck': solid fo 'q' (square pyramid a = 12, h = 18) or 'k' (cone r = 6, h = 18); cut at distance s 1–18 from the apex; k = s/18.
   mode 'stern': star st sirb/sonne/sira/arkt/bet (R/R☉ 0.0084/1/1.7/25/760); model sun diameter d 1–10 cm.
   apply(cfg) keys: mode, R, w, D, f, fo, s, st, d, hide, reset, locked
   seen: 'ro:<R>:<w>' · 'pa:<D>:<f>' · 'st:<fo>:<s>' · 'sn:<st>:<d>'
   Registers window.Sims.geo10_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const vMat = (R, w) => Math.PI * (R * R - (R - w) * (R - w)) * 100;
export const vIn = (R, w) => Math.PI * (R - w) * (R - w) * 100;
export const tiefe = (D, f) => (D / 2) ** 2 / (4 * f);
export const vSchale = (D, f) => Math.PI * (D / 2) ** 4 / (8 * f);
export const fl = (fo, s) => { const k = s / 18; return fo === 'q' ? 144 * k * k : Math.PI * 36 * k * k; };
const STAR = { sirb: 0.0084, sonne: 1, sira: 1.7, arkt: 25, bet: 760 };
const STR = {
  R: L3('Außenradius', '外半径', 'Outer radius'), w: L3('Wandstärke', '壁厚', 'Wall thickness'),
  D: L3('Durchmesser der Schüssel', '碟的直径', 'Diameter of the dish'), f: L3('Brennweite', '焦距', 'Focal length'),
  fo: L3('Körper', '立体', 'Solid'), foO: { q: L3('Pyramide', '棱锥', 'Pyramid'), k: L3('Kegel', '圆锥', 'Cone') }, s: L3('Abstand des Schnitts von der Spitze', '截面到顶点的距离', 'Distance of the cut from the apex'),
  st: L3('Stern', '恒星', 'Star'), stO: { sirb: L3('Sirius B', '天狼星 B', 'Sirius B'), sonne: L3('Sonne', '太阳', 'Sun'), sira: L3('Sirius A', '天狼星 A', 'Sirius A'), arkt: L3('Arktur', '大角星', 'Arcturus'), bet: L3('Beteigeuze', '参宿四', 'Betelgeuse') }, d: L3('Modell-Sonne: Durchmesser', '模型太阳的直径', 'Model Sun: diameter'),
  roR: L3('Innenradius {r} cm · Innenvolumen {vi} L · Material {vm} cm³', '内半径 {r} cm · 内部容积 {vi} L · 材料 {vm} cm³', 'inner radius {r} cm · inner volume {vi} L · material {vm} cm³'),
  roP: L3('Tiefe {t} cm · Fassungsvermögen {v} L', '深度 {t} cm · 容积 {v} L', 'depth {t} cm · capacity {v} L'),
  roS: L3('k = {s} : 18 = {k} · Schnittfläche {a} cm² = k² · Grundfläche ({g} cm²)', 'k = {s} ÷ 18 = {k} · 截面积 {a} cm² = k² · 底面积（{g} cm²）', 'k = {s} ÷ 18 = {k} · cross-section {a} cm² = k² · base ({g} cm²)'),
  roN: L3('{n}: {x}-facher Sonnendurchmesser · Modell {m} · Volumen {v}-fach', '{n}：太阳直径的 {x} 倍 · 模型 {m} · 体积 {v} 倍', '{n}: {x} times the Sun’s diameter · model {m} · volume {v} times'),
  tR: L3('Ein Rohr: Zylinder minus Zylinder', '管子：圆柱减圆柱', 'A pipe: cylinder minus cylinder'), tP: L3('Querschnitt der Parabolschüssel', '抛物面碟的截面', 'Cross-section of the parabolic dish'), tS: L3('Schnitt parallel zur Grundfläche', '平行于底面的截面', 'Cut parallel to the base'), tN: L3('Sterne im Größenvergleich', '恒星大小比较', 'Stars compared in size'),
  fokus: L3('Brennpunkt', '焦点', 'focus'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const len = cm => cm >= 100 ? N(cm / 100, 1) + ' m' : cm >= 1 ? N(cm, 1) + ' cm' : N(cm * 10, 2) + ' mm';
const big = v => v >= 1e6 ? N(v / 1e6, 0) + ' Mio.'.replace('Mio.', I18N.lang === 'zh' ? '百万' : I18N.lang === 'en' ? 'million' : 'Mio.') : v >= 10 ? N(v, 0) : v >= 0.01 ? N(v, 2) : N(v * 1e6, 1) + ' · 10⁻⁶';

function makeFlat(init) {
  const st = Object.assign({ mode: 'rohr', R: 5, w: 0.1, D: 80, f: 20, fo: 'q', s: 6, st: 'sonne', d: 10, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.R = sl('R', 2, 10, 0.5, v => N(v, 1) + ' cm'); ctl.w = sl('w', 0.1, 1.5, 0.1, v => N(v, 1) + ' cm');
    ctl.D = sl('D', 30, 120, 5, v => N(v, 0) + ' cm'); ctl.f = sl('f', 20, 60, 5, v => N(v, 0) + ' cm');
    ctl.fo = sg('fo', ['q', 'k'], o => T(STR.foO[o])); ctl.s = sl('s', 1, 18, 1, v => N(v, 0) + ' cm');
    ctl.st = sg('st', ['sirb', 'sonne', 'sira', 'arkt', 'bet'], o => T(STR.stO[o])); ctl.d = sl('d', 1, 10, 1, v => N(v, 0) + ' cm');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ rohr: ['R', 'w'], schale: ['D', 'f'], streck: ['fo', 's'], stern: ['st', 'd'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'rohr') { see(`ro:${st.R}:${st.w}`); ro = T(STR.roR).replace('{r}', N(st.R - st.w, 1)).replace('{vi}', N(vIn(st.R, st.w) / 1000, 2)).replace('{vm}', N(vMat(st.R, st.w), 1)); }
    else if (Mo === 'schale') { see(`pa:${st.D}:${st.f}`); ro = T(STR.roP).replace('{t}', N(tiefe(st.D, st.f), 2)).replace('{v}', N(vSchale(st.D, st.f) / 1000, 2)); }
    else if (Mo === 'streck') { see(`st:${st.fo}:${st.s}`); ro = T(STR.roS).replace('{s}', N(st.s, 0)).replace('{k}', N(st.s / 18, 3)).replace('{a}', N(fl(st.fo, st.s), 2)).replace('{g}', N(fl(st.fo, 18), 2)); }
    else { see(`sn:${st.st}:${st.d}`); const x = STAR[st.st]; ro = T(STR.roN).replace('{n}', T(STR.stO[st.st])).replace('{x}', x < 0.1 ? N(x, 4) : N(x, 1)).replace('{m}', len(st.d * x)).replace('{v}', big(x ** 3)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ rohr: 'tR', schale: 'tP', streck: 'tS', stern: 'tN' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'rohr') {
      const sc = 6, cx = 110, cy = 92;
      s.el('circle', { cx, cy, r: st.R * sc, style: 'fill:#9aa4ae' }); s.el('circle', { cx, cy, r: (st.R - st.w) * sc, style: 'fill:#cfe6f5' });
      line(cx, cy, cx + st.R * sc, cy, 'stroke:var(--text);stroke-width:1'); tx(cx + st.R * sc / 2, cy - 3, 'R', 8, 'middle', 'var(--text)', 600);
      if (!st.hide) { tx(250, 70, 'V = π · (R² − r²) · l', 8.5, 'middle', 'var(--text)', 600); tx(250, 90, N(vMat(st.R, st.w), 1) + ' cm³', 9, 'middle', 'var(--text)', 700); }
      else tx(250, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'schale') {
      const sc = 2.2, cx = 170, by = 140, r = st.D / 2, t = tiefe(st.D, st.f);
      let d = ''; for (let i = 0; i <= 40; i++) { const x = -r + i * r / 20; d += (i ? 'L' : 'M') + (cx + x * sc) + ',' + (by - x * x / (4 * st.f) * sc); }
      s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      line(cx - r * sc, by - t * sc, cx + r * sc, by - t * sc, 'stroke:var(--muted);stroke-dasharray:3 2');
      if (st.f * sc < 135) { s.el('circle', { cx, cy: by - st.f * sc, r: 3, style: 'fill:#d0632c' }); tx(cx + 6, by - st.f * sc + 3, T(STR.fokus), 7, 'start', '#d0632c', 600); }
      if (!st.hide) tx(cx + r * sc + 4, by - t * sc / 2, N(t, 1) + ' cm', 7.5, 'start', 'var(--text)', 600); else tx(300, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'streck') {
      const sc = 6.5, ax = 110, ay = 22, k = st.s / 18, hb = st.fo === 'q' ? 6 : 6;
      s.el('path', { d: `M${ax},${ay}L${ax - hb * sc},${ay + 18 * sc}L${ax + hb * sc},${ay + 18 * sc}Z`, style: 'fill:#e8eef5;stroke:var(--muted)' });
      line(ax - hb * k * sc, ay + st.s * sc, ax + hb * k * sc, ay + st.s * sc, 'stroke:#d0632c;stroke-width:2.5');
      s.el('circle', { cx: ax, cy: ay, r: 3, style: 'fill:var(--text)' }); tx(ax + 6, ay + 2, 'Z', 8, 'start', 'var(--text)', 700);
      if (!st.hide) { tx(250, 60, 'k = ' + N(k, 3), 9, 'middle', 'var(--text)', 700); tx(250, 80, 'A = k² · G', 8.5, 'middle', 'var(--text)', 600); tx(250, 100, N(fl(st.fo, st.s), 1) + ' cm²', 9, 'middle', '#d0632c', 700); }
      else tx(250, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else {
      const order = ['sirb', 'sonne', 'sira', 'arkt', 'bet'];
      order.forEach((o, i) => { const x = 30 + i * 70, lr = Math.log10(STAR[o]) + 3; const h = lr / 6 * 110; s.el('rect', { x: x - 15, y: 145 - h, width: 30, height: h, style: `fill:${o === st.st ? '#d0632c' : '#9aa4ae'}` }); tx(x, 158, T(STR.stO[o]), 7, 'middle', 'var(--text)', 600); });
      tx(20, 30, 'log', 7, 'start');
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'R', 'w', 'D', 'f', 'fo', 's', 'st', 'd'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { rohr: [V3(0.22, 0.16, 0.3), V3(0, 0.04, 0)], schale: [V3(0.0, 0.28, 0.5), V3(0, 0.06, 0)], streck: [V3(0.2, 0.16, 0.3), V3(0, 0.06, 0)], stern: [V3(0.0, 0.12, 0.42), V3(0, 0.04, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.rohr[0], target: CAM.rohr[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 4 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.R, st.w, st.D, st.f, st.fo, st.s, st.st, st.d, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'rohr') {
      const sc = 0.008, L = 0.25, R = st.R * sc, r = (st.R - st.w) * sc;
      const shape = new THREE.Shape(); shape.absarc(0, 0, R, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absarc(0, 0, r, 0, Math.PI * 2, true); shape.holes.push(hole);
      const g = new THREE.ExtrudeGeometry(shape, { depth: L, bevelEnabled: false, curveSegments: 40 }); const o = add(g, mat(0x9aa4ae, { metalness: 0.5, side: THREE.DoubleSide })); o.rotation.y = Math.PI / 2; o.position.set(-L / 2, R + 0.002, 0);
      add(new THREE.CylinderGeometry(r * 0.98, r * 0.98, L, 32), mat(0x4aa3d8, { transparent: true, opacity: 0.35 }), 0, R + 0.002, 0).rotation.z = Math.PI / 2;
      label(0, V3(L / 2, 2 * R + 0.01, 0), 'R = ' + N(st.R, 1) + ' cm'); label(1, V3(-L / 2, 2 * R + 0.01, 0), 'w = ' + N(st.w, 1) + ' cm');
      if (!st.hide) label(2, V3(0, 2 * R + 0.03, 0), N(vMat(st.R, st.w), 0) + ' cm³');
    } else if (Mo === 'schale') {
      const sc = 0.003, r = st.D / 2, pts = [];
      for (let i = 0; i <= 30; i++) { const x = i * r / 30; pts.push(new THREE.Vector2(x * sc, x * x / (4 * st.f) * sc)); }
      add(new THREE.LatheGeometry(pts, 48), mat(0xd8dce2, { metalness: 0.6, side: THREE.DoubleSide }), 0, 0.02, 0);
      add(new THREE.SphereGeometry(0.006, 14, 10), mat(0xd0632c), 0, 0.02 + st.f * sc, 0);
      const t = tiefe(st.D, st.f);
      label(0, V3(r * sc, 0.02 + t * sc, 0), 'D = ' + N(st.D, 0) + ' cm'); label(1, V3(0, 0.02 + st.f * sc, 0), 'f = ' + N(st.f, 0) + ' cm');
      if (!st.hide) label(2, V3(-r * sc, 0.02 + t * sc, 0), N(t, 1) + ' cm');
    } else if (Mo === 'streck') {
      const sc = 0.008, H = 18 * sc, k = st.s / 18, seg = st.fo === 'q' ? 4 : 40, rb = st.fo === 'q' ? 6 * Math.SQRT2 * sc : 6 * sc;
      const solid = add(new THREE.ConeGeometry(rb, H, seg, 1, false, Math.PI / 4), mat(0xa8c4e0, { transparent: true, opacity: 0.35, side: THREE.DoubleSide }), 0, H / 2, 0);
      const cut = add(new THREE.CylinderGeometry(rb * k, rb * k, 0.0015, seg, 1, false, Math.PI / 4), mat(0xd0632c), 0, H - st.s * sc, 0);
      add(new THREE.SphereGeometry(0.004, 12, 8), mat(0x30343a), 0, H, 0);
      label(0, V3(0, H + 0.01, 0), 'Z'); label(1, V3(rb * k + 0.01, H - st.s * sc, 0), 's = ' + N(st.s, 0) + ' cm');
      if (!st.hide) label(2, V3(-rb * k - 0.02, H - st.s * sc, 0), N(fl(st.fo, st.s), 1) + ' cm²');
      void solid; void cut;
    } else {
      const x = STAR[st.st], rs = 0.02, rS = Math.min(0.3, rs * x);
      add(new THREE.SphereGeometry(rs, 32, 20), mat(0xf6d04a, { emissive: 0xe0a020, emissiveIntensity: 0.5 }), -0.08, rs, 0);
      const col = { sirb: 0xe8f0ff, sonne: 0xf6d04a, sira: 0xdde8ff, arkt: 0xf0a050, bet: 0xe05030 }[st.st];
      if (x <= 4) add(new THREE.SphereGeometry(Math.max(0.0015, rS), 32, 20), mat(col, { emissive: col, emissiveIntensity: 0.4 }), 0.06, Math.max(0.0015, rS), 0);
      else { const arc = add(new THREE.SphereGeometry(0.3, 48, 24, 0, Math.PI * 2, 0, 0.5), mat(col, { emissive: col, emissiveIntensity: 0.3, side: THREE.DoubleSide, transparent: true, opacity: 0.6 }), 0.06, -0.3 + 0.08, 0); void arc; }
      label(0, V3(-0.08, 2 * rs + 0.005, 0), T(STR.stO.sonne)); label(1, V3(0.06, Math.min(0.09, 2 * Math.max(0.0015, rS)) + 0.005, 0), T(STR.stO[st.st]));
      if (!st.hide) label(2, V3(0, 0.12, 0), len(st.d * x));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geo10_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
