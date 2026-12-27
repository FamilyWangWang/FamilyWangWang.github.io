/* Astronomie Kl. 7–10 – Sonnensystem im Maßstab, gebundene Rotation des Mondes, Sonnenhöhe und Schatten, räumliche Sternbilder.
   mode 'modell': Sun = ball of 1 m diameter (scale 1 : 1.392 · 10⁹). planet p = 1 … 8 (Merkur … Neptun): model diameter
       2r/1392000 m, model distance a · 107.5 m (a in AU), light time a · 8.32 min.
   mode 'mond': Moon on its orbit, t = 0 … 27 days (one orbit 27.3 d); gebunden: rotation synchronous with the orbit (marked side
       always faces the Earth); otherwise the Moon does not rotate (marker keeps its direction in space).
   mode 'schatten': stick 1 m at latitude 50° N, jz winter/fruehling/sommer (declination −23.44/0/+23.44°), local solar time
       h = 6 … 18. Sun elevation from sin h = sin φ sin δ + cos φ cos δ cos H; shadow length 1/tan(elevation).
   mode 'sterne': bild orion/wagen seen from the Earth (ansicht erde) or from the side (seite); real distances in light years.
   apply(cfg) keys: mode, p, t, gebunden, jz, h, bild, ansicht, hide, reset, locked
   seen: 'p:<p>' · 'm:<gebunden 0/1>:<t>' · 's:<jz>:<h>' · 'st:<bild>:<ansicht>'
   Registers window.Sims.planet3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PL = [
  [L3('Merkur', '水星', 'Mercury'), 2440, 0.387, 0x9d9a95], [L3('Venus', '金星', 'Venus'), 6052, 0.723, 0xe8cf9a], [L3('Erde', '地球', 'Earth'), 6371, 1, 0x3f7fd0],
  [L3('Mars', '火星', 'Mars'), 3390, 1.524, 0xc1502e], [L3('Jupiter', '木星', 'Jupiter'), 69911, 5.203, 0xd6b08a], [L3('Saturn', '土星', 'Saturn'), 58232, 9.537, 0xe3cf98],
  [L3('Uranus', '天王星', 'Uranus'), 25362, 19.19, 0x9fd8e0], [L3('Neptun', '海王星', 'Neptune'), 24622, 30.07, 0x4f6fd8]];
const STARS = {
  orion: [['Beteigeuze', 5.92, 7.4, 550, 0xff8a4a, 1.3], ['Rigel', 5.24, -8.2, 860, 0xbfd4ff, 1.3], ['Bellatrix', 5.42, 6.35, 250, 0xcfdcff, 1], ['Mintaka', 5.53, -0.3, 1200, 0xcfdcff, 0.9],
    ['Alnilam', 5.6, -1.2, 2000, 0xcfdcff, 1], ['Alnitak', 5.68, -1.94, 1260, 0xcfdcff, 1], ['Saiph', 5.8, -9.67, 650, 0xcfdcff, 0.9]],
  wagen: [['Dubhe', 11.06, 61.75, 123, 0xffe2b0, 1.1], ['Merak', 11.03, 56.38, 79, 0xffffff, 1], ['Phekda', 11.9, 53.69, 84, 0xffffff, 1], ['Megrez', 12.26, 57.03, 81, 0xffffff, 0.8],
    ['Alioth', 12.9, 55.96, 83, 0xffffff, 1.1], ['Mizar', 13.4, 54.93, 86, 0xffffff, 1], ['Alkaid', 13.79, 49.31, 104, 0xdfe8ff, 1]] };
const LINES = { orion: [[0, 2], [3, 4], [4, 5], [2, 3], [0, 5], [5, 6], [3, 1], [1, 6]], wagen: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]] };
const SCALE = { orion: 1000, wagen: 100 };
const STR = {
  p: L3('Planet', '行星', 'Planet'), t: L3('Tag', '天', 'Day'), gebunden: L3('Mond dreht sich einmal pro Umlauf', '月球每绕一圈自转一次', 'Moon turns once per orbit'),
  jz: L3('Tag im Jahr', '一年中的日子', 'Day of the year'), jzO: { winter: L3('21. Dezember', '12 月 21 日', '21 December'), fruehling: L3('21. März', '3 月 21 日', '21 March'), sommer: L3('21. Juni', '6 月 21 日', '21 June') },
  h: L3('Uhrzeit (Ortszeit)', '时间（地方时）', 'Time (local solar time)'), bild: L3('Sternbild', '星座', 'Constellation'), bildO: { orion: L3('Orion', '猎户座', 'Orion'), wagen: L3('Großer Wagen', '北斗七星', 'Big Dipper') },
  ansicht: L3('Blick', '视角', 'View'), ansO: { erde: L3('von der Erde', '从地球看', 'from the Earth'), seite: L3('von der Seite', '从侧面看', 'from the side') },
  roP: L3('{p}: im Modell {d} groß, {s} von der Sonne entfernt (Sonne = Kugel mit 1 m Durchmesser) · Licht braucht {l}', '{p}：模型中直径 {d}，离太阳 {s}（太阳 = 直径 1 m 的球）· 光要走 {l}', '{p}: {d} across in the model, {s} from the Sun (Sun = ball 1 m across) · light takes {l}'),
  roM: L3('Tag {t}: Der Mond hat {w}° seines Umlaufs zurückgelegt. Zur Erde zeigt {s}.', '第 {t} 天：月球已绕行 {w}°。朝向地球的是{s}。', 'Day {t}: the Moon has completed {w}° of its orbit. Facing the Earth is {s}.'),
  vorn: L3('die markierte Seite', '有标记的一面', 'the marked side'), seitl: L3('eine andere Seite – die Markierung ist am Rand', '另一面——标记在边缘', 'another side – the marker is at the edge'), hinten: L3('die Rückseite – die Markierung ist nicht zu sehen', '背面——看不到标记', 'the far side – the marker cannot be seen'),
  roS: L3('{j}, {h} Uhr: Sonnenhöhe {e}°, Schatten des 1-m-Stabs {l} m lang, er zeigt nach {r}', '{j}，{h} 点：太阳高度 {e}°，1 m 长杆的影长 {l} m，指向{r}', '{j}, {h}:00: Sun elevation {e}°, shadow of the 1 m stick {l} m long, pointing {r}'),
  nacht: L3('{j}, {h} Uhr: Die Sonne steht unter dem Horizont – kein Schatten.', '{j}，{h} 点：太阳在地平线以下——没有影子。', '{j}, {h}:00: the Sun is below the horizon – no shadow.'),
  dir: [L3('Norden', '北', 'north'), L3('Nordosten', '东北', 'north-east'), L3('Osten', '东', 'east'), L3('Südosten', '东南', 'south-east'), L3('Süden', '南', 'south'), L3('Südwesten', '西南', 'south-west'), L3('Westen', '西', 'west'), L3('Nordwesten', '西北', 'north-west')],
  roSt: L3('{b} {a}: {r}', '{b}{a}：{r}', '{b} {a}: {r}'), flach: L3('Die Sterne bilden ein flaches Bild am Himmel.', '星星在天上组成一幅平面的图形。', 'The stars form a flat picture in the sky.'),
  tief: L3('Die Sterne sind zwischen {a} und {b} Lichtjahre von uns entfernt.', '这些星星离我们 {a} 到 {b} 光年。', 'The stars are between {a} and {b} light years away from us.'),
  tP: L3('Abstände von der Sonne (in AE)', '与太阳的距离（单位 AU）', 'Distances from the Sun (in AU)'), tM: L3('Der Mond, von der Erde aus gesehen', '从地球上看月球', 'The Moon as seen from the Earth'),
  tS: L3('Sonnenhöhe im Tageslauf', '一天中的太阳高度', 'Sun elevation during the day'), tSt: L3('Entfernungen der Sterne (Lichtjahre)', '恒星的距离（光年）', 'Distances of the stars (light years)'),
  erde: L3('Erde', '地球', 'Earth'), sonne: L3('Sonne, 1 m', '太阳，1 m', 'Sun, 1 m'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
export const modelDiam = p => 2 * PL[p - 1][1] / 1392000;          /* m */
export const modelDist = p => PL[p - 1][2] * 149.6e6 / 1.392e6;     /* m */
export const lightMin = p => PL[p - 1][2] * 8.317;
const DEC = { winter: -23.44, fruehling: 0, sommer: 23.44 }, PHI = 50 * Math.PI / 180, R = Math.PI / 180;
export function sunVec(jz, h) { const d = DEC[jz] * R, H = 15 * (h - 12) * R;
  return { e: -Math.cos(d) * Math.sin(H), n: Math.sin(d) * Math.cos(PHI) - Math.cos(d) * Math.cos(H) * Math.sin(PHI), u: Math.sin(d) * Math.sin(PHI) + Math.cos(d) * Math.cos(H) * Math.cos(PHI) }; }
export const elev = (jz, h) => Math.asin(sunVec(jz, h).u) / R;
export function moonFace(g, t) { const th = 2 * Math.PI * t / 27.3, rot = g ? th : 0; return Math.cos(rot - th); }   /* 1: marked side faces Earth */
const fmLen = m => m < 0.01 ? N(m * 1000, 1) + ' mm' : m < 1 ? N(m * 1000, 0) + ' mm' : N(m, 2) + ' m';
const fmDist = m => m < 1000 ? N(Math.round(m), 0) + ' m' : N(m / 1000, 1) + ' km';
const fmTime = mn => mn < 60 ? N(mn, 1) + ' min' : N(mn / 60, 1) + ' h';

function makeFlat(init) {
  const st = Object.assign({ mode: 'modell', p: 3, t: 0, gebunden: true, jz: 'sommer', h: 12, bild: 'orion', ansicht: 'erde', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.p = sl('p', 1, 8, 1, v => T(PL[Math.round(v) - 1][0]));
    ctl.t = sl('t', 0, 27, 1, v => N(v, 0)); ctl.gebunden = Controls.toggle({ label: () => T(STR.gebunden), value: st.gebunden, onChange: guard('gebunden', v => { st.gebunden = !!v; }) });
    ctl.jz = sg('jz', ['winter', 'fruehling', 'sommer'], o => T(STR.jzO[o])); ctl.h = sl('h', 6, 18, 1, v => N(v, 0) + ':00');
    ctl.bild = sg('bild', ['orion', 'wagen'], o => T(STR.bildO[o])); ctl.ansicht = sg('ansicht', ['erde', 'seite'], o => T(STR.ansO[o]));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ modell: ['p'], mond: ['t', 'gebunden'], schatten: ['jz', 'h'], sterne: ['bild', 'ansicht'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'modell') { see(`p:${st.p}`); ro = T(STR.roP).replace('{p}', T(PL[st.p - 1][0])).replace('{d}', fmLen(modelDiam(st.p))).replace('{s}', fmDist(modelDist(st.p))).replace('{l}', fmTime(lightMin(st.p))); }
    else if (M === 'mond') { see(`m:${st.gebunden ? 1 : 0}:${st.t}`); const f = moonFace(st.gebunden, st.t);
      ro = T(STR.roM).replace('{t}', N(st.t, 0)).replace('{w}', N(Math.round(360 * st.t / 27.3), 0)).replace('{s}', T(f > 0.7 ? STR.vorn : f > -0.3 ? STR.seitl : STR.hinten)); }
    else if (M === 'schatten') { see(`s:${st.jz}:${st.h}`); const s = sunVec(st.jz, st.h), j = T(STR.jzO[st.jz]);
      if (s.u <= 0.005) ro = T(STR.nacht).replace('{j}', j).replace('{h}', N(st.h, 0));
      else { const hor = Math.hypot(s.e, s.n);
        ro = T(STR.roS).replace('{j}', j).replace('{h}', N(st.h, 0)).replace('{e}', N(elev(st.jz, st.h), 0)).replace('{l}', N(hor / s.u, 2)).replace('{r}', T(STR.dir[dirIdx(-s.e, -s.n)])); } }
    else { see(`st:${st.bild}:${st.ansicht}`); const ds = STARS[st.bild].map(s => s[3]);
      ro = T(STR.roSt).replace('{b}', T(STR.bildO[st.bild])).replace('{a}', T(STR.ansO[st.ansicht])).replace('{r}', st.ansicht === 'erde' ? T(STR.flach) : T(STR.tief).replace('{a}', N(Math.min(...ds), 0)).replace('{b}', N(Math.max(...ds), 0))); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const title = k => tx(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const hex = c => '#' + c.toString(16).padStart(6, '0');
    if (M === 'modell') {
      title('tP'); const X = a => 20 + a / 31 * 300; line(20, 90, 320, 90, 'stroke:var(--muted)'); s.el('circle', { cx: 20, cy: 90, r: 6, style: 'fill:#f5c542' });
      PL.forEach((p, i) => { const on = i + 1 === st.p; s.el('circle', { cx: X(p[2]), cy: 90, r: on ? 5 : 3, style: `fill:${hex(p[3])};stroke:${on ? 'var(--text)' : 'none'}` });
        if (i >= 3 || on) tx(X(p[2]), i % 2 ? 112 : 76, T(p[0]), 7, 'middle', on ? 'var(--text)' : 'var(--muted)', on ? 700 : 500); });
      for (const a of [0, 10, 20, 30]) tx(X(a), 150, N(a, 0) + T({ de: ' AE', zh: ' AU', en: ' AU' }), 7);
    } else if (M === 'mond') {
      title('tM'); s.el('circle', { cx: 170, cy: 90, r: 50, style: 'fill:#d8d8d0;stroke:var(--muted)' });
      if (!st.hide) { const th = 2 * Math.PI * st.t / 27.3, rot = st.gebunden ? th : 0, rel = rot - th, f = Math.cos(rel); if (f > 0) s.el('circle', { cx: 170 + 50 * Math.sin(rel), cy: 90, r: 6, style: 'fill:#c0392b' }); }
      else tx(170, 95, '?', 20, 'middle', 'var(--text)', 700);
    } else if (M === 'schatten') {
      title('tS'); const X = h => 30 + (h - 6) * 24, Y = e => 150 - e * 1.6; line(30, 150, 318, 150, 'stroke:var(--muted)');
      (st.hide ? [] : ['winter', 'fruehling', 'sommer']).forEach((jz, k) => { const pts = []; for (let h = 6; h <= 18; h += 0.25) { const e = elev(jz, h); if (e > 0) pts.push(`${X(h)},${Y(e)}`); }
        if (pts.length) s.el('polyline', { points: pts.join(' '), style: `fill:none;stroke:${['#2f6fae', '#2f8f5b', '#d0632c'][k]};stroke-width:${jz === st.jz ? 2.2 : 1};opacity:${jz === st.jz ? 1 : 0.5}` }); });
      for (const h of [6, 9, 12, 15, 18]) tx(X(h), 162, N(h, 0) + ':00', 7);
      if (!st.hide) { const e = elev(st.jz, st.h); if (e > 0) s.el('circle', { cx: X(st.h), cy: Y(e), r: 4, style: 'fill:#f5c542;stroke:#b07d00' }); }
      tx(24, Y(60) + 3, '60°', 7, 'end'); line(28, Y(60), 32, Y(60), 'stroke:var(--muted)');
    } else {
      title('tSt'); const ss = STARS[st.bild], mx = Math.max(...ss.map(x => x[3]));
      ss.forEach((x, i) => { const y = 30 + i * 18; tx(80, y + 9, x[0], 7.5, 'end', 'var(--text)', 600);
        if (!st.hide && st.ansicht === 'seite') { s.el('rect', { x: 86, y, width: x[3] / mx * 200, height: 11, style: `fill:${hex(x[4] === 0xffffff ? 0xa9bdd3 : x[4])}` }); tx(90 + x[3] / mx * 200, y + 9, N(x[3], 0), 7, 'start'); } else tx(90, y + 9, '?', 8, 'start', 'var(--text)', 700); });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'p', 't', 'gebunden', 'jz', 'h', 'bild', 'ansicht'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}
function dirIdx(e, n) { const a = Math.atan2(e, n); return ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8; }   /* 0 = north, clockwise */

/* ---------- 3D ---------- */
function starPos(bild) {
  const ss = STARS[bild], u = ss.map(([, ra, de]) => { const a = ra * 15 * R, d = de * R; return V(Math.cos(d) * Math.cos(a), Math.sin(d), -Math.cos(d) * Math.sin(a)); });
  const f = u.reduce((s, x) => s.add(x), V(0, 0, 0)).normalize(), e = V(0, 1, 0).cross(f).normalize(), n = f.clone().cross(e).normalize();
  return ss.map((s, i) => { const k = s[3] / SCALE[bild]; return V(-u[i].dot(e) * k, u[i].dot(n) * k, -u[i].dot(f) * k); });
}
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.6, 2.2), target: V(0, 0, 0), fov: 38, minDistance: 0.05, maxDistance: 12, designAspect: 1.6, maxPolar: Math.PI });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
  const lb = Array.from({ length: 9 }, () => bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const lineOf = (pts, color, op = 1) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: op < 1, opacity: op })); dyn.add(l); return l; };
  const bgDark = new THREE.Color(0x05070d), bgDay = scene.background.clone();
  let view0 = '', k0 = '';
  function setView(M, st) {
    const dark = M !== 'schatten'; bench.table.visible = !dark; scene.background.copy(dark ? bgDark : bgDay); if (scene.fog) { scene.fog.color.copy(scene.background); scene.fog.near = dark ? 200 : 22; scene.fog.far = dark ? 400 : 46; }
    if (M === 'modell') { camera.position.set(1.0, 0.68, 0.62); controls.target.set(0.72, 0.6, 0); }
    else if (M === 'mond') { camera.position.set(0, 1.5, 1.1); controls.target.set(0, 0.3, 0); }
    else if (M === 'schatten') { camera.position.set(0.5, 1.15, 1.55); controls.target.set(0, 0.25, 0); }
    else { const P = starPos(st.bild), c = P.reduce((s, x) => s.add(x), V(0, 0, 0)).multiplyScalar(1 / P.length), D = -c.z;
      if (st.ansicht === 'erde') { const u = P.map(p => p.clone().normalize()).reduce((s, x) => s.add(x), V(0, 0, 0)).normalize(); camera.position.copy(u.clone().multiplyScalar(0.2)); controls.target.copy(u); } else { camera.position.set(D * 1.25, D * 0.25, -D * 0.5); controls.target.set(0, 0, -D * 0.5); } }
    controls.update();
  }
  function sync() {
    const st = flat.state, M = st.mode, vk = M + (M === 'sterne' ? st.bild + st.ansicht : '');
    if (vk !== view0) { view0 = vk; setView(M, st); }
    const kk = JSON.stringify([M, st.p, st.t, st.gebunden, st.jz, st.h, st.bild, st.ansicht, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'modell') {
      add(new THREE.SphereGeometry(0.5, 48, 32), new THREE.MeshBasicMaterial({ color: 0xffc94a }), 0, 0.6, 0); label(0, V(0.36, 0.3, 0.3), T(STR.sonne));
      const pl = new THREE.PointLight(0xffffff, 2.5, 0, 0); pl.position.set(0, 0.6, 0); dyn.add(pl);
      const p = PL[st.p - 1], r = modelDiam(st.p) / 2;
      add(new THREE.SphereGeometry(r, 32, 20), mat(p[3], { emissive: p[3], emissiveIntensity: 0.35 }), 0.75, 0.6, 0);
      if (st.p === 6) { const ring = add(new THREE.RingGeometry(r * 1.3, r * 2.2, 40), new THREE.MeshBasicMaterial({ color: 0xd9c38f, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }), 0.75, 0.6, 0); ring.rotation.x = -1.2; }
      label(1, V(0.75, 0.6 + r + 0.02, 0), T(p[0]) + ' · ' + fmLen(modelDiam(st.p)));
      if (!st.hide) label(2, V(0.75, 0.48, 0), '→ ' + fmDist(modelDist(st.p)));
    } else if (M === 'mond') {
      const y = 0.3, Rr = 0.6, th = 2 * Math.PI * st.t / 27.3;
      add(new THREE.SphereGeometry(0.12, 32, 20), mat(0x3f7fd0, { emissive: 0x0d2a55, emissiveIntensity: 0.6 }), 0, y, 0); label(0, V(0, y + 0.14, 0), T(STR.erde));
      const pts = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * 2 * Math.PI; pts.push(V(Rr * Math.cos(a), y, -Rr * Math.sin(a))); } lineOf(pts, 0x6f7f99, 0.6);
      const g = new THREE.Group(); g.position.set(Rr * Math.cos(th), y, -Rr * Math.sin(th)); g.rotation.y = st.gebunden ? th : 0; dyn.add(g);
      add(new THREE.SphereGeometry(0.05, 32, 20), mat(0xcfcfc8, { emissive: 0x303030 }), 0, 0, 0, g);
      if (!st.hide) { const mk = add(new THREE.ConeGeometry(0.014, 0.035, 12), new THREE.MeshBasicMaterial({ color: 0xe03a2a }), -0.055, 0, 0, g); mk.rotation.z = -Math.PI / 2; }
      const amb = new THREE.AmbientLight(0xffffff, 0.6); dyn.add(amb);
      if (!st.hide) label(1, V(g.position.x, y + 0.09, g.position.z), T(STR.t) + ' ' + N(st.t, 0));
    } else if (M === 'schatten') {
      const Lr = 0.3, s = sunVec(st.jz, st.h);
      add(new THREE.CylinderGeometry(0.5, 0.5, 0.01, 64), mat(0xe8e2d6), 0, 0.005, 0);
      [['N', 0, -0.56], ['S', 0, 0.56], [T({ de: 'O', zh: '东', en: 'E' }), 0.56, 0], [T({ de: 'W', zh: '西', en: 'W' }), -0.56, 0]].forEach(([t, x, z], i) => label(2 + i, V(x, 0.02, z), t));
      add(new THREE.CylinderGeometry(0.01, 0.01, Lr, 12), mat(0x333333), 0, 0.01 + Lr / 2, 0);
      if (!st.hide && s.u > 0.005) {
        const sp = V(s.e, s.u, -s.n).normalize().multiplyScalar(0.6).add(V(0, 0.01 + Lr, 0)); add(new THREE.SphereGeometry(0.05, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd34a }), sp.x, sp.y, sp.z);
        const sx = -s.e / s.u * Lr, sz = s.n / s.u * Lr, len = Math.hypot(sx, sz), sh = add(new THREE.BoxGeometry(0.03, 0.002, Math.min(len, 1.6)), new THREE.MeshBasicMaterial({ color: 0x222222, transparent: true, opacity: 0.75 }), 0, 0.012, 0);
        const ux = sx / len, uz = sz / len, ll = Math.min(len, 1.6); sh.position.set(ux * ll / 2, 0.012, uz * ll / 2); sh.rotation.y = Math.atan2(ux, uz);
        lineOf([V(0, 0.01 + Lr, 0), sp], 0xffd34a, 0.5); label(0, V(ux * ll, 0.03, uz * ll), N(len / Lr, 2) + ' m');
      }
      label(1, V(0, 0.36, 0), '1 m');
    } else {
      const P0 = starPos(st.bild), ss = STARS[st.bild], P = st.ansicht === 'erde' ? P0.map(p => p.clone().normalize()) : P0;
      P.forEach((p, i) => { add(new THREE.SphereGeometry((st.ansicht === 'erde' ? 0.008 : 0.012 * (-p.z)) * ss[i][5], 16, 12), new THREE.MeshBasicMaterial({ color: ss[i][4] }), p.x, p.y, p.z);
        if (st.ansicht === 'seite') label(i, p.clone().add(V(0, 0.01 * (-p.z), 0)), ss[i][0] + (st.hide ? '' : ' · ' + N(ss[i][3], 0) + ' Lj')); });
      LINES[st.bild].forEach(([a, b]) => lineOf([P[a], P[b]], 0x6f8fbf, 0.7));
      if (st.ansicht === 'seite') { add(new THREE.SphereGeometry(0.02, 16, 12), new THREE.MeshBasicMaterial({ color: 0x3f7fd0 }), 0, 0, 0); label(7, V(0, 0.03, 0), T(STR.erde)); P.forEach(p => lineOf([V(0, 0, 0), p], 0x445066, 0.35)); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.planet3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
