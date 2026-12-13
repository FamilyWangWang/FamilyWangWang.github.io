/* Geometrie 8 (Kl. 7–10): Gelenkviereck, Scherung, Katheten- und Höhensatz, Sinussatz am Leuchtturm.
   mode 'gelenk': hinged rods; art 'raute' (4,4,4,4) · 'parallel' (6,4,6,4) · 'drachen' (3,3,6,6); angle al at A (40–140°, step 10).
   mode 'scher': stack of cards; form 'parallelogramm' (base 6, height 4, top shifted by v) or 'dreieck' (apex at x = v); v −4 … 8.
   mode 'kathete': right triangle, hypotenuse c = 10, segment p next to B (1–9), q = 10 − p; satz 'kathete' (a² = c·p) or 'hoehe' (h² = p·q).
   mode 'sinus': baseline AB = 500 m; sight angles al at A and be at B (30–85°, step 5); ziel 'turm' (60°, 70°) or 'boje' (45°, 80°).
   apply(cfg) keys: mode, art, al, form, v, satz, p, sa, sb, ziel, hide, reset, locked
   seen: 'gl:<art>:<al>' · 'sc:<form>:<v>' · 'ka:<satz>:<p>' · 'si:<ziel>:<sa>:<sb>'
   Registers window.Sims.geo8_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180;
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
export function quad(art, al) {
  const a = al * RAD;
  if (art === 'drachen') { const h = a / 2, B = [3 * Math.cos(h), 3 * Math.sin(h)], D = [B[0], -B[1]], C = [B[0] + Math.sqrt(36 - B[1] * B[1]), 0]; return [[0, 0], B, C, D]; }
  const s = art === 'raute' ? 4 : 6, D = [4 * Math.cos(a), 4 * Math.sin(a)];
  return [[0, 0], [s, 0], [s + D[0], D[1]], D];
}
export function quadInfo(art, al) {
  const [A, B, C, D] = quad(art, al), e = Math.hypot(C[0] - A[0], C[1] - A[1]), f = Math.hypot(D[0] - B[0], D[1] - B[1]);
  const dot = (C[0] - A[0]) * (D[0] - B[0]) + (C[1] - A[1]) * (D[1] - B[1]);
  const name = art === 'drachen' ? 'drachen' : art === 'raute' ? (al === 90 ? 'quadrat' : 'raute') : (al === 90 ? 'rechteck' : 'parallelogramm');
  return { e, f, perp: Math.abs(dot) < 1e-6, gleich: Math.abs(e - f) < 1e-6, name };
}
export const umfang = (form, v) => form === 'parallelogramm' ? 2 * (6 + Math.hypot(v, 4)) : 6 + Math.hypot(v, 4) + Math.hypot(6 - v, 4);
export const TARGET = { turm: [60, 70], boje: [45, 80] };
export function sight(sa, sb) { const g = 180 - sa - sb, AL = 500 * Math.sin(sb * RAD) / Math.sin(g * RAD), BL = 500 * Math.sin(sa * RAD) / Math.sin(g * RAD); return { g, AL, BL, L: [AL * Math.cos(sa * RAD), AL * Math.sin(sa * RAD)] }; }
const STR = {
  art: L3('Stäbe', '木条', 'Rods'), artO: { raute: L3('4 gleiche', '4 根等长', '4 equal'), parallel: L3('je 2 gegenüber gleich', '对边两两相等', 'opposite pairs equal'), drachen: L3('je 2 benachbart gleich', '邻边两两相等', 'adjacent pairs equal') },
  al: L3('Winkel bei A', 'A 处的角', 'Angle at A'),
  form: L3('Figur', '图形', 'Figure'), formO: { parallelogramm: L3('Parallelogramm', '平行四边形', 'parallelogram'), dreieck: L3('Dreieck', '三角形', 'triangle') },
  v: L3('Verschiebung der oberen Karte', '顶层卡片的平移', 'Shift of the top card'),
  satz: L3('Satz', '定理', 'Theorem'), satzO: { kathete: L3('Kathetensatz', '射影定理（直角边）', 'leg theorem'), hoehe: L3('Höhensatz', '射影定理（高）', 'altitude theorem') },
  p: L3('Abschnitt p', '射影 p', 'Segment p'),
  sa: L3('Peilwinkel bei A', 'A 处的观测角', 'Sighting angle at A'), sb: L3('Peilwinkel bei B', 'B 处的观测角', 'Sighting angle at B'),
  ziel: L3('Ziel', '目标', 'Target'), zielO: { turm: L3('Leuchtturm', '灯塔', 'lighthouse'), boje: L3('Boje', '浮标', 'buoy') },
  nm: { quadrat: L3('Quadrat', '正方形', 'square'), raute: L3('Raute', '菱形', 'rhombus'), rechteck: L3('Rechteck', '长方形', 'rectangle'), parallelogramm: L3('Parallelogramm', '平行四边形', 'parallelogram'), drachen: L3('Drachenviereck', '筝形', 'kite') },
  ja: L3('ja', '是', 'yes'), nein: L3('nein', '否', 'no'),
  roG: L3('{n} · Diagonalen e = {e} cm, f = {f} cm · senkrecht: {s} · gleich lang: {g}', '{n} · 对角线 e = {e} cm，f = {f} cm · 互相垂直：{s} · 等长：{g}', '{n} · diagonals e = {e} cm, f = {f} cm · perpendicular: {s} · equal: {g}'),
  roS: L3('Grundseite 6 cm · Höhe 4 cm · Fläche {A} cm² · Umfang {U} cm', '底 6 cm · 高 4 cm · 面积 {A} cm² · 周长 {U} cm', 'base 6 cm · height 4 cm · area {A} cm² · perimeter {U} cm'),
  roK: L3('p = {p} cm, q = {q} cm · a² = {a2} cm², c · p = {cp} cm² · h² = {h2} cm², p · q = {pq} cm²', 'p = {p} cm，q = {q} cm · a² = {a2} cm²，c · p = {cp} cm² · h² = {h2} cm²，p · q = {pq} cm²', 'p = {p} cm, q = {q} cm · a² = {a2} cm², c · p = {cp} cm² · h² = {h2} cm², p · q = {pq} cm²'),
  roI: L3('α = {a}°, β = {b}°, γ = {g}° · Entfernung von A: {AL} m, von B: {BL} m · {z}', 'α = {a}°，β = {b}°，γ = {g}° · 到 A 的距离：{AL} m，到 B：{BL} m · {z}', 'α = {a}°, β = {b}°, γ = {g}° · distance from A: {AL} m, from B: {BL} m · {z}'),
  hit: L3('Ziel getroffen', '对准目标', 'target sighted'), miss: L3('Ziel verfehlt', '没有对准目标', 'target missed'),
  tG: L3('Das Gelenkviereck', '活动四边形', 'The hinged quadrilateral'), tS: L3('Gleiche Grundseite, gleiche Höhe', '同底等高', 'Same base, same height'), tK: L3('Flächen am rechtwinkligen Dreieck', '直角三角形上的面积', 'Areas at the right triangle'), tI: L3('Peilung von zwei Punkten', '从两点观测', 'Sighting from two points'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'gelenk', art: 'raute', al: 60, form: 'parallelogramm', v: 2, satz: 'kathete', p: 2, sa: 40, sb: 40, ziel: 'turm', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.art = sg('art', ['raute', 'parallel', 'drachen'], o => T(STR.artO[o])); ctl.al = sl('al', 40, 140, 10, v => N(v, 0) + '°');
    ctl.form = sg('form', ['parallelogramm', 'dreieck'], o => T(STR.formO[o])); ctl.v = sl('v', -4, 8, 1, v => N(v, 0) + ' cm');
    ctl.satz = sg('satz', ['kathete', 'hoehe'], o => T(STR.satzO[o])); ctl.p = sl('p', 1, 9, 1, v => N(v, 0) + ' cm');
    ctl.ziel = sg('ziel', ['turm', 'boje'], o => T(STR.zielO[o])); ctl.sa = sl('sa', 30, 85, 5, v => N(v, 0) + '°'); ctl.sb = sl('sb', 30, 85, 5, v => N(v, 0) + '°');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ gelenk: ['art', 'al'], scher: ['form', 'v'], kathete: ['satz', 'p'], sinus: ['ziel', 'sa', 'sb'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'gelenk') { see(`gl:${st.art}:${st.al}`); const q = quadInfo(st.art, st.al); ro = T(STR.roG).replace('{n}', T(STR.nm[q.name])).replace('{e}', f1(q.e)).replace('{f}', f1(q.f)).replace('{s}', T(q.perp ? STR.ja : STR.nein)).replace('{g}', T(q.gleich ? STR.ja : STR.nein)); }
    else if (Mo === 'scher') { see(`sc:${st.form}:${st.v}`); ro = T(STR.roS).replace('{A}', N(st.form === 'parallelogramm' ? 24 : 12, 0)).replace('{U}', f1(umfang(st.form, st.v))); }
    else if (Mo === 'kathete') { see(`ka:${st.satz}:${st.p}`); const p = st.p, q = 10 - p; ro = T(STR.roK).replace('{p}', N(p, 0)).replace('{q}', N(q, 0)).replace('{a2}', N(10 * p, 0)).replace('{cp}', N(10 * p, 0)).replace('{h2}', N(p * q, 0)).replace('{pq}', N(p * q, 0)); }
    else { see(`si:${st.ziel}:${st.sa}:${st.sb}`); const s = sight(st.sa, st.sb), t = TARGET[st.ziel]; ro = T(STR.roI).replace('{a}', N(st.sa, 0)).replace('{b}', N(st.sb, 0)).replace('{g}', N(s.g, 0)).replace('{AL}', N(Math.round(s.AL), 0)).replace('{BL}', N(Math.round(s.BL), 0)).replace('{z}', T(st.sa === t[0] && st.sb === t[1] ? STR.hit : STR.miss)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const poly = (pts, style) => s.el('polygon', { points: pts.map(p => p.join(',')).join(' '), style });
    tx(170, 13, T(STR[{ gelenk: 'tG', scher: 'tS', kathete: 'tK', sinus: 'tI' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'gelenk') {
      const sc = 13, O = [110, 105], P = q => [O[0] + q[0] * sc, O[1] - q[1] * sc], V = quad(st.art, st.al).map(P);
      poly(V, 'fill:#e8c040;fill-opacity:0.2;stroke:var(--text);stroke-width:2');
      ['A', 'B', 'C', 'D'].forEach((n, i) => tx(V[i][0] + (i === 0 ? -7 : i === 2 ? 7 : 0), V[i][1] + (i === 3 ? -5 : i === 1 && st.art === 'drachen' ? -5 : 10), n, 8, 'middle', 'var(--text)', 700));
      if (st.hide) return;
      line(V[0][0], V[0][1], V[2][0], V[2][1], 'stroke:#2f6fae;stroke-dasharray:3 2'); line(V[1][0], V[1][1], V[3][0], V[3][1], 'stroke:#d0632c;stroke-dasharray:3 2');
      tx(330, 150, T(STR.nm[quadInfo(st.art, st.al).name]), 10, 'end', 'var(--text)', 700);
    } else if (Mo === 'scher') {
      const sc = 13, O = [100, 145], P = (x, y) => [O[0] + x * sc, O[1] - y * sc];
      const pts = st.form === 'parallelogramm' ? [P(0, 0), P(6, 0), P(6 + st.v, 4), P(st.v, 4)] : [P(0, 0), P(6, 0), P(st.v, 4)];
      poly(st.form === 'parallelogramm' ? [P(0, 0), P(6, 0), P(6, 4), P(0, 4)] : [P(0, 0), P(6, 0), P(3, 4)], 'fill:none;stroke:var(--muted);stroke-dasharray:3 2');
      poly(pts, 'fill:#2f6fae;fill-opacity:0.25;stroke:#2f6fae;stroke-width:1.6');
      line(P(st.v, 4)[0], P(st.v, 4)[1], P(st.v, 0)[0], P(st.v, 0)[1], 'stroke:#d0632c;stroke-dasharray:2 2'); tx(P(st.v, 2)[0] + 4, P(st.v, 2)[1], 'h = 4', 7.5, 'start', '#d0632c', 600);
      tx(P(3, 0)[0], O[1] + 11, 'g = 6', 7.5, 'middle', 'var(--text)', 600);
    } else if (Mo === 'kathete') {
      const p = st.p, q = 10 - p, h = Math.sqrt(p * q), sc = 6, O = [120, 100], P = (x, y) => [O[0] + x * sc, O[1] - y * sc];
      const A = [0, 0], B = [10, 0], H = [10 - p, 0], C = [10 - p, h];
      if (st.satz === 'kathete') {
        poly([P(0, 0), P(10, 0), P(10, -10), P(0, -10)], 'fill:none;stroke:var(--muted)');
        if (!st.hide) poly([P(H[0], 0), P(10, 0), P(10, -10), P(H[0], -10)], 'fill:#2f6fae;fill-opacity:0.35;stroke:#2f6fae');
        const d = [B[0] - C[0], B[1] - C[1]], nrm = [d[1], -d[0]];
        if (!st.hide) poly([P(...C), P(...B), P(B[0] - nrm[0], B[1] - nrm[1]), P(C[0] - nrm[0], C[1] - nrm[1])].map(x => x), 'fill:#2f6fae;fill-opacity:0.35;stroke:#2f6fae');
        if (!st.hide) { tx(P(H[0] + p / 2, -5)[0], P(0, -5)[1], 'c · p', 8, 'middle', 'var(--text)', 700); const m = [(C[0] + B[0] - nrm[0]) / 2, (C[1] + B[1] - nrm[1]) / 2]; tx(P(...m)[0] + 6, P(...m)[1], 'a²', 8, 'middle', 'var(--text)', 700); }
      } else if (!st.hide) {
        poly([P(H[0], 0), P(H[0], h), P(H[0] - h, h), P(H[0] - h, 0)], 'fill:#2a9d5a;fill-opacity:0.35;stroke:#2a9d5a');
        poly([P(H[0], 0), P(10, 0), P(10, -q), P(H[0], -q)], 'fill:#2a9d5a;fill-opacity:0.35;stroke:#2a9d5a');
        tx(P(H[0] - h / 2, h / 2)[0], P(0, h / 2)[1] + 3, 'h²', 8, 'middle', 'var(--text)', 700); tx(P(H[0] + p / 2, 0)[0], P(0, -q / 2)[1] + 3, 'p · q', 8, 'middle', 'var(--text)', 700);
      }
      poly([P(...A), P(...B), P(...C)], 'fill:#e8c040;fill-opacity:0.4;stroke:var(--text);stroke-width:1.5');
      line(P(...C)[0], P(...C)[1], P(...H)[0], P(...H)[1], 'stroke:#d0632c;stroke-dasharray:2 2');
      tx(P(...A)[0] - 6, P(...A)[1] + 3, 'A', 8, 'end', 'var(--text)', 700); tx(P(...B)[0] + 6, P(...B)[1] + 3, 'B', 8, 'start', 'var(--text)', 700); tx(P(...C)[0], P(...C)[1] - 4, 'C', 8, 'middle', 'var(--text)', 700);
    } else {
      const sc = 0.2, O = [120, 150], P = (x, y) => [O[0] + x * sc, O[1] - y * sc];
      line(...P(-100, 0), ...P(600, 0), 'stroke:#c9a86a;stroke-width:3');
      const t = sight(...TARGET[st.ziel]).L; s.el('circle', { cx: P(...t)[0], cy: P(...t)[1], r: 4, style: `fill:${st.ziel === 'turm' ? '#d0632c' : '#e8c040'}` });
      tx(P(0, 0)[0], O[1] + 11, 'A', 8, 'middle', 'var(--text)', 700); tx(P(500, 0)[0], O[1] + 11, 'B', 8, 'middle', 'var(--text)', 700);
      const ray = (x0, ang, c) => { const L = 700, e = [x0 + L * Math.cos(ang * RAD), L * Math.sin(ang * RAD)]; line(...P(x0, 0), ...P(...e), `stroke:${c};stroke-width:1.2`); };
      if (!st.hide) { ray(0, st.sa, '#2f6fae'); ray(500, 180 - st.sb, '#2a9d5a'); }
      if (!st.hide) { const L = sight(st.sa, st.sb).L; s.el('circle', { cx: P(...L)[0], cy: P(...L)[1], r: 2.5, style: 'fill:var(--text)' }); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'art', 'al', 'form', 'v', 'satz', 'p', 'sa', 'sb', 'ziel'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { gelenk: [V3(0.02, 0.4, 0.3), V3(0, 0, 0)], scher: [V3(0.25, 0.22, 0.42), V3(0, 0.05, 0)], kathete: [V3(0, 0.5, 0.33), V3(0, 0, 0.07)], sinus: [V3(0, 0.38, 0.4), V3(0, 0, -0.08)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.gelenk[0], target: CAM.gelenk[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const rod = (p, q, r, color) => { const d = q.clone().sub(p), L = d.length(); const m = add(new THREE.CylinderGeometry(r, r, L, 10), mat(color)); m.position.copy(p).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };
  const flatPoly = (pts, y, color, op = 0.55) => { const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); add(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, side: THREE.DoubleSide }), 0, y, 0); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.art, st.al, st.form, st.v, st.satz, st.p, st.sa, st.sb, st.ziel, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'gelenk') {
      const Q = quad(st.art, st.al), cx = Q.reduce((s, p) => s + p[0], 0) / 4, cy = Q.reduce((s, p) => s + p[1], 0) / 4, s = 0.028;
      const P = q => V3((q[0] - cx) * s, 0.006, -(q[1] - cy) * s), V = Q.map(P);
      const cols = st.art === 'raute' ? [0x2f6fae, 0x2f6fae, 0x2f6fae, 0x2f6fae] : st.art === 'parallel' ? [0x2f6fae, 0xd0632c, 0x2f6fae, 0xd0632c] : [0x2f6fae, 0xd0632c, 0xd0632c, 0x2f6fae];
      for (let i = 0; i < 4; i++) rod(V[i], V[(i + 1) % 4], 0.004, cols[i]);
      V.forEach((p, i) => { add(new THREE.CylinderGeometry(0.006, 0.006, 0.012, 16), mat(0x777b80, { metalness: 0.5 }), p.x, 0.006, p.z); label(i, p.clone().add(V3(0, 0.01, 0)), 'ABCD'[i]); });
      if (!st.hide) { const g = new THREE.BufferGeometry().setFromPoints([V[0], V[2]]), g2 = new THREE.BufferGeometry().setFromPoints([V[1], V[3]]); dyn.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x2f6fae }))); dyn.add(new THREE.Line(g2, new THREE.LineBasicMaterial({ color: 0xd0632c })));
        label(4, V3(0, 0.05, -0.1), T(STR.nm[quadInfo(st.art, st.al).name])); }
    } else if (Mo === 'scher') {
      const s = 0.03, n = 16, dy = 4 * s / n, x0 = -3 * s;
      for (let i = 0; i < n; i++) {
        const yc = (i + 0.5) / n, left = st.form === 'parallelogramm' ? x0 + st.v * s * yc : x0 + st.v * s * yc, right = st.form === 'parallelogramm' ? left + 6 * s : x0 + 6 * s + (st.v - 6) * s * yc;
        add(new THREE.BoxGeometry(Math.max(0.001, right - left), dy * 0.92, 0.06), mat(i % 2 ? 0x2f6fae : 0x4f8fce), (left + right) / 2, (i + 0.5) * dy, 0);
      }
      label(0, V3(0, -0.005, 0.04), 'g = 6 cm'); if (!st.hide) label(1, V3(x0 + st.v * s + 0.02, 4 * s + 0.01, 0), st.form === 'parallelogramm' ? 'A = 24 cm²' : 'A = 12 cm²');
    } else if (Mo === 'kathete') {
      const p = st.p, q = 10 - p, h = Math.sqrt(p * q), s = 0.016, P = (x, y) => [(x - 5) * s, -(y - 2) * s];
      const H = [10 - p, 0], C = [10 - p, h];
      const tri = [P(0, 0), P(10, 0), P(...C)]; flatPoly(tri, 0.004, 0xe8c040, 0.8);
      const V = (x, y, yy = 0.006) => V3((x - 5) * s, yy, -(y - 2) * s);
      rod(V(0, 0), V(10, 0), 0.0018, 0x333333); rod(V(10, 0), V(...C), 0.0018, 0x333333); rod(V(...C), V(0, 0), 0.0018, 0x333333);
      label(0, V(0, 0), 'A'); label(1, V(10, 0), 'B'); label(2, V(...C), 'C');
      if (st.satz === 'kathete') {
        flatPoly([P(0, 0), P(10, 0), P(10, -10), P(0, -10)], 0.002, 0xcfcac0, 0.5);
        if (!st.hide) { const d = [10 - C[0], -C[1]], nrm = [d[1], -d[0]];
          flatPoly([P(...H), P(10, 0), P(10, -10), P(H[0], -10)], 0.005, 0x2f6fae);
          flatPoly([P(...C), P(10, 0), P(10 - nrm[0], -nrm[1]), P(C[0] - nrm[0], C[1] - nrm[1])], 0.005, 0x2f6fae);
          label(3, V(H[0] + p / 2, -5), 'c · p = ' + N(10 * p, 0)); label(4, V((C[0] + 10 - nrm[0]) / 2, (C[1] - nrm[1]) / 2), 'a² = ' + N(10 * p, 0)); }
      } else if (!st.hide) {
        flatPoly([P(...H), P(H[0], h), P(H[0] - h, h), P(H[0] - h, 0)], 0.005, 0x2a9d5a);
        flatPoly([P(...H), P(10, 0), P(10, -q), P(H[0], -q)], 0.005, 0x2a9d5a);
        label(3, V(H[0] - h / 2, h / 2), 'h² = ' + N(p * q, 0)); label(4, V(H[0] + p / 2, -q / 2), 'p · q = ' + N(p * q, 0));
      }
    } else {
      const s = 0.0004, P = (x, y, yy = 0) => V3((x - 250) * s, yy, -y * s + 0.06);
      add(new THREE.BoxGeometry(0.36, 0.002, 0.07), mat(0xd9c9a0, { roughness: 1 }), 0, 0.001, 0.095);
      add(new THREE.BoxGeometry(0.36, 0.001, 0.3), mat(0x5a8fb0, { roughness: 0.3 }), 0, 0.0005, -0.09);
      [[0, 'A'], [500, 'B']].forEach(([x, n], i) => { const p = P(x, 0); add(new THREE.CylinderGeometry(0.004, 0.004, 0.02, 10), mat(0x555a60), p.x, 0.01, p.z); label(i, P(x, 0, 0.022), n); });
      const tt = sight(...TARGET.turm).L, tb = sight(...TARGET.boje).L;
      const pt = P(...tt); add(new THREE.CylinderGeometry(0.006, 0.009, 0.05, 16), mat(0xf2f2f2), pt.x, 0.025, pt.z); add(new THREE.CylinderGeometry(0.0062, 0.0062, 0.01, 16), mat(0xd0632c), pt.x, 0.035, pt.z);
      const pb = P(...tb); add(new THREE.SphereGeometry(0.006, 14, 10), mat(0xe8c040), pb.x, 0.004, pb.z);
      label(2, P(...(st.ziel === 'turm' ? tt : tb), st.ziel === 'turm' ? 0.06 : 0.015), T(STR.zielO[st.ziel]));
      const ray = (x0, ang, c) => { const L = 700; const a = P(x0, 0, 0.004), b = P(x0 + L * Math.cos(ang * RAD), L * Math.sin(ang * RAD), 0.004); dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineBasicMaterial({ color: c }))); };
      if (!st.hide) { ray(0, st.sa, 0x2f6fae); ray(500, 180 - st.sb, 0x2a9d5a); }
      if (!st.hide) { const L = sight(st.sa, st.sb).L; const pl = P(...L); add(new THREE.SphereGeometry(0.003, 10, 8), mat(0x222222), pl.x, 0.004, pl.z); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geo8_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
