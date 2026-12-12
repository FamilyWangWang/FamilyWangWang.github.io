/* Schwingungen & Wellen – Schwebung, Erdbebenwellen, Erdbeben orten, Tsunami (ES module).
   mode 'beat': two tuning forks, f1 = 440 Hz, f2 = 430 … 450 Hz (step 0.5). Sum = 2·cos(π·Δf·t)·sin(2π·f̄·t):
       one tone of f̄ = (f1 + f2)/2 whose loudness swells and fades |f1 − f2| times per second (beat frequency).
   mode 'quake': cross-section of the Earth (R = 6371 km, outer core from 2890 km depth – liquid, inner core from 5150 km).
       Station at angular distance D = 0 … 180° (step 5) from the epicentre. Direct P and S waves reach D ≤ 103°;
       S waves cannot cross the liquid outer core → no direct S beyond 103°; P waves are refracted by the core →
       P shadow zone 103° … 140°, PKP arrives from 140° on. Travel times (Jeffreys–Bullen, rounded, minutes) tabulated.
   mode 'locate': three stations S1 (0|0), S2 (300|50), S3 (120|260) km; quake eq A (150|100), B (60|200), C (250|220).
       vP = 6 km/s, vS = 3.5 km/s → S−P delay Δt = d/vS − d/vP, d = 8.4 km/s · Δt. k = 0 … 3 distance circles drawn.
   mode 'tsunami': wave of period 15 min, 1 m high in the deep ocean (depth h0 = 1000 … 6000 m, step 500), crest at
       position x = 0 … 100 % of a 1000 km profile; h(x) = h0 up to 50 %, then falling exponentially to 10 m at 100 %.
       v = √(g·h), height A = 1 m · (h0/h)^(1/4) (Green's law), wavelength λ = v · 900 s.
   apply(cfg) keys: mode, f2, D, eq, k, h0, x, hide, reset, locked
   seen: 'b:<f2>' · 'q:<D>' · 'l:<eq>:<k>' · 't:<h0>:<x>'
   Registers window.Sims.seism3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  f2: L3('Frequenz der zweiten Stimmgabel (Hz)', '第二个音叉的频率（Hz）', 'Frequency of the second tuning fork (Hz)'),
  D: L3('Entfernung der Station (Winkel am Erdmittelpunkt, °)', '台站距离（地心角，°）', 'Distance of the station (angle at the Earth’s centre, °)'),
  eq: L3('Erdbeben', '地震', 'Earthquake'), eqO: { A: L3('A', 'A', 'A'), B: L3('B', 'B', 'B'), C: L3('C', 'C', 'C') },
  k: L3('gezeichnete Entfernungskreise', '画出的距离圆', 'Distance circles drawn'),
  h0: L3('Tiefe des offenen Meeres (m)', '开阔海洋的深度（m）', 'Depth of the open ocean (m)'), x: L3('Position der Welle (% des Wegs zur Küste)', '波的位置（到海岸路程的 %）', 'Position of the wave (% of the way to the coast)'),
  roB: L3('Man hört einen Ton von {fm} Hz; seine Lautstärke schwankt {fb}-mal pro Sekunde (Schwebungsfrequenz {fb} Hz)', '听到一个 {fm} Hz 的音；它的响度每秒起伏 {fb} 次（拍频 {fb} Hz）', 'You hear a tone of {fm} Hz; its loudness swells {fb} times per second (beat frequency {fb} Hz)'),
  roB0: L3('Beide Gabeln schwingen gleich: ein gleichmäßig lauter Ton von 440 Hz, keine Schwebung', '两个音叉振动相同：一个响度均匀的 440 Hz 音，没有拍', 'Both forks vibrate alike: a steady 440 Hz tone, no beats'),
  roQ: L3('{d}° = {km} km · P-Welle: {p} · S-Welle: {s}', '{d}° = {km} km · P 波：{p} · S 波：{s}', '{d}° = {km} km · P wave: {p} · S wave: {s}'),
  after: L3('nach {t} min', '{t} 分钟后到达', 'after {t} min'), none: L3('kommt nicht direkt an', '不能直接到达', 'does not arrive directly'),
  roL: L3('S−P-Zeit: S1 {a} s, S2 {b} s, S3 {c} s{x}', 'S−P 时间差：S1 {a} s，S2 {b} s，S3 {c} s{x}', 'S−P time: S1 {a} s, S2 {b} s, S3 {c} s{x}'),
  roLx: L3(' · Entfernungen: {d}', ' · 距离：{d}', ' · distances: {d}'),
  roT: L3('Meerestiefe {h} m · Geschwindigkeit {v} km/h · Wellenhöhe {a} m · Wellenlänge {l} km', '海深 {h} m · 速度 {v} km/h · 波高 {a} m · 波长 {l} km', 'Water depth {h} m · speed {v} km/h · wave height {a} m · wavelength {l} km'),
  tB: L3('Lautstärke (Einhüllende) in der ersten Sekunde', '第一秒内的响度（包络线）', 'Loudness (envelope) in the first second'), tQ: L3('Laufzeit nach Entfernung', '走时与距离', 'Travel time against distance'),
  tL: L3('Seismogramme: Ankunft von P und S', '地震图：P 波与 S 波的到达', 'Seismograms: arrival of P and S'), tT: L3('Meerestiefe und Geschwindigkeit entlang des Wegs', '沿途的海深与速度', 'Water depth and speed along the way'),
  mantle: L3('Mantel', '地幔', 'mantle'), outer: L3('äußerer Kern (flüssig)', '外核（液态）', 'outer core (liquid)'), inner: L3('innerer Kern', '内核', 'inner core'),
  quake: L3('Erdbeben', '地震', 'earthquake'), station: L3('Station', '台站', 'station'), coast: L3('Küste', '海岸', 'coast'), shadow: L3('Schattenzone', '阴影区', 'shadow zone'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
export const beat = f2 => ({ fb: Math.abs(440 - f2), fm: (440 + f2) / 2 });
const TP = [[0, 0], [10, 2.4], [20, 4.6], [30, 6.2], [40, 7.6], [50, 8.9], [60, 10.1], [70, 11.1], [80, 12.0], [90, 12.8], [100, 13.6], [103, 13.8]];
const TS = [[0, 0], [10, 4.3], [20, 8.3], [30, 11.2], [40, 13.7], [50, 16.0], [60, 18.2], [70, 20.1], [80, 21.8], [90, 23.3], [100, 24.7], [103, 25.1]];
const TK = [[140, 19.4], [160, 19.9], [180, 20.2]];
const interp = (tab, d) => { for (let i = 1; i < tab.length; i++) if (d <= tab[i][0]) { const [a, ta] = tab[i - 1], [b, tb] = tab[i]; return ta + (tb - ta) * (d - a) / (b - a); } return tab[tab.length - 1][1]; };
export const tP = D => D <= 103 ? interp(TP, D) : D >= 140 ? interp(TK, D) : null;
export const tS = D => D <= 103 ? interp(TS, D) : null;
export const ST = [[0, 0], [300, 50], [120, 260]], EQ = { A: [150, 100], B: [60, 200], C: [250, 220] };
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const spDelay = d => d / 3.5 - d / 6;
export const hAt = (h0, x) => x <= 50 ? h0 : h0 * Math.pow(10 / h0, (x - 50) / 50);
export function tsu(h0, x) { const h = hAt(h0, x), v = Math.sqrt(9.81 * h); return { h, v: v * 3.6, A: Math.pow(h0 / h, 0.25), lam: v * 900 / 1000 }; }

function makeFlat(init) {
  const st = Object.assign({ mode: 'beat', f2: 440, D: 40, eq: 'A', k: 0, h0: 4000, x: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, d) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: v => N(v, d), onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.f2 = sl('f2', 430, 450, 0.5, 1); ctl.D = sl('D', 0, 180, 5, 0);
    ctl.eq = Controls.segmented({ label: () => T(STR.eq), value: st.eq, options: ['A', 'B', 'C'].map(v => ({ value: v, label: () => T(STR.eqO[v]) })), onChange: guard('eq', v => { st.eq = v; }) });
    ctl.k = sl('k', 0, 3, 1, 0); ctl.h0 = sl('h0', 1000, 6000, 500, 0); ctl.x = sl('x', 0, 100, 5, 0);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ beat: ['f2'], quake: ['D'], locate: ['eq', 'k'], tsunami: ['h0', 'x'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'beat') { see(`b:${st.f2}`); const b = beat(st.f2); ro = b.fb === 0 ? T(STR.roB0) : T(STR.roB).replace('{fm}', N(b.fm, Number.isInteger(b.fm) ? 0 : Number.isInteger(b.fm * 2) ? 1 : 2)).split('{fb}').join(N(b.fb, Number.isInteger(b.fb) ? 0 : 1)); }
    else if (M === 'quake') { see(`q:${st.D}`); const p = tP(st.D), s = tS(st.D), f = t => t === null ? T(STR.none) : T(STR.after).replace('{t}', N(t, 1));
      ro = T(STR.roQ).replace('{d}', st.D).replace('{km}', N(Math.round(st.D * 111.2 / 10) * 10, 0)).replace('{p}', f(p)).replace('{s}', f(s)); }
    else if (M === 'locate') { see(`l:${st.eq}:${st.k}`); const ds = ST.map(s => dist(s, EQ[st.eq])), dt = ds.map(spDelay);
      ro = T(STR.roL).replace('{a}', N(dt[0], 1)).replace('{b}', N(dt[1], 1)).replace('{c}', N(dt[2], 1)).replace('{x}', st.k ? T(STR.roLx).replace('{d}', ds.slice(0, st.k).map((d, i) => 'S' + (i + 1) + ' ' + N(Math.round(d), 0) + ' km').join(', ')) : ''); }
    else { see(`t:${st.h0}:${st.x}`); const w = tsu(st.h0, st.x); ro = T(STR.roT).replace('{h}', N(Math.round(w.h), 0)).replace('{v}', N(Math.round(w.v), 0)).replace('{a}', N(w.A, 1)).replace('{l}', N(Math.round(w.lam), 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const axes = (xl, yl) => { line(40, 150, 320, 150, 'stroke:var(--muted)'); line(40, 24, 40, 150, 'stroke:var(--muted)'); s.txt(320, 164, xl, 8.5, 'end', 'var(--muted)', 600); s.txt(44, 30, yl, 8.5, 'start', 'var(--muted)', 600); };
    if (M === 'beat') {
      title('tB'); const X = t => 40 + t * 280, Y0 = 92, A = 50; line(40, Y0, 320, Y0, 'stroke:var(--muted);stroke-opacity:0.4'); line(40, 150, 320, 150, 'stroke:var(--muted)'); s.txt(320, 164, 't (s)', 8.5, 'end', 'var(--muted)', 600);
      [0.25, 0.5, 0.75].forEach(t => s.txt(X(t), 161, N(t, 2), 7.5, 'middle', 'var(--muted)', 500));
      if (st.hide) return; const fb = beat(st.f2).fb, up = [], dn = [];
      for (let t = 0; t <= 1.0001; t += 0.002) { const e = Math.abs(Math.cos(Math.PI * fb * t)); up.push([X(t), Y0 - A * e]); dn.push([X(t), Y0 + A * e]); }
      s.el('path', { d: 'M' + up.map(p => p.join(',')).join('L') + 'L' + dn.reverse().map(p => p.join(',')).join('L') + 'Z', style: 'fill:#2f6fae;fill-opacity:0.35;stroke:#2f6fae;stroke-width:1' });
    } else if (M === 'quake') {
      title('tQ'); const X = d => 40 + d / 180 * 280, Y = t => 150 - t / 26 * 115; axes('°', 'min');
      [30, 60, 90, 120, 150].forEach(d => s.txt(X(d), 161, String(d), 7.5, 'middle', 'var(--muted)', 500)); [10, 20].forEach(t => s.txt(36, Y(t) + 3, String(t), 7.5, 'end', 'var(--muted)', 500));
      s.el('rect', { x: X(103), y: 24, width: X(140) - X(103), height: 126, style: 'fill:var(--muted);fill-opacity:0.15' });
      const curve = (f, a, b, col) => { const pts = []; for (let d = a; d <= b + 1e-9; d += 1) pts.push([X(d), Y(f(d))]); path(pts, `fill:none;stroke:${col};stroke-width:1.6`); };
      curve(tP, 0, 103, '#2f6fae'); curve(tP, 140, 180, '#2f6fae'); curve(tS, 0, 103, '#c0392b');
      s.txt(X(60) - 4, Y(tP(60)) + 12, 'P', 9, 'start', '#2f6fae', 700); s.txt(X(60) - 4, Y(tS(60)) - 5, 'S', 9, 'start', '#c0392b', 700);
      if (st.hide) return; line(X(st.D), 24, X(st.D), 150, 'stroke:var(--text);stroke-dasharray:3 3');
      [[tP(st.D), '#2f6fae'], [tS(st.D), '#c0392b']].forEach(([t, c]) => { if (t !== null) s.el('circle', { cx: X(st.D), cy: Y(t), r: 3.2, style: `fill:${c}` }); });
    } else if (M === 'locate') {
      title('tL'); const X = t => 52 + t / 100 * 266; line(52, 150, 318, 150, 'stroke:var(--muted)'); s.txt(318, 164, 't (s)', 8.5, 'end', 'var(--muted)', 600); [25, 50, 75].forEach(t => s.txt(X(t), 161, String(t), 7.5, 'middle', 'var(--muted)', 500));
      ST.forEach((p, i) => { const y = 45 + i * 36, d = dist(p, EQ[st.eq]), ta = d / 6, tb = d / 3.5; s.txt(46, y + 3, 'S' + (i + 1), 8.5, 'end', 'var(--text)', 700);
        const pts = []; for (let t = 0; t <= 100; t += 0.25) { const a = t < ta ? 0.4 : t < tb ? 3 + 2 * Math.sin(t * 7) : 9 * Math.exp(-(t - tb) / 12); pts.push([X(t), y - a * Math.sin(t * 13.7 + i)]); }
        path(pts, 'fill:none;stroke:var(--text);stroke-width:0.8');
        if (!st.hide) { line(X(ta), y - 13, X(ta), y + 13, 'stroke:#2f6fae;stroke-width:1.5'); line(X(tb), y - 13, X(tb), y + 13, 'stroke:#c0392b;stroke-width:1.5'); if (i === 0) { s.txt(X(ta), y - 15, 'P', 8, 'middle', '#2f6fae', 700); s.txt(X(tb), y - 15, 'S', 8, 'middle', '#c0392b', 700); } } });
    } else {
      title('tT'); const X = x => 40 + x / 100 * 280, Yh = h => 40 + h / 6000 * 105; line(40, 40, 320, 40, 'stroke:#2f6fae;stroke-width:1.2'); s.txt(36, 43, '0', 7.5, 'end', 'var(--muted)', 500); s.txt(36, Yh(6000) + 3, '6000 m', 7.5, 'end', 'var(--muted)', 500);
      [25, 50, 75].forEach(x => s.txt(X(x), 161, x + ' %', 7.5, 'middle', 'var(--muted)', 500)); s.txt(320, 34, T(STR.coast), 8, 'end', 'var(--muted)', 600);
      const bed = []; for (let x = 0; x <= 100; x += 1) bed.push([X(x), Yh(hAt(st.h0, x))]); s.el('path', { d: 'M' + bed.map(p => p.join(',')).join('L') + `L${X(100)},150L40,150Z`, style: 'fill:#8a6a3a;fill-opacity:0.5' });
      const vp = []; for (let x = 0; x <= 100; x += 1) vp.push([X(x), 150 - tsu(st.h0, x).v / 900 * 115]); path(vp, 'fill:none;stroke:#c0392b;stroke-width:1.4;stroke-dasharray:4 2'); s.txt(X(4), 150 - tsu(st.h0, 0).v / 900 * 115 - 4, 'v', 9, 'start', '#c0392b', 700);
      if (!st.hide) s.el('circle', { cx: X(st.x), cy: 40, r: 3.5, style: 'fill:#c0392b' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'f2', 'D', 'eq', 'k', 'h0', 'x'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { beat: [V(0.3, 1.2, 2.4), V(0, 0.55, 0)], quake: [V(0.15, 1.2, 4.3), V(0, 1.1, 0)], locate: [V(0.3, 2.3, 2.6), V(0, 0.2, 0.1)], tsunami: [V(0.4, 1.3, 2.9), V(0, 0.35, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.beat[0], target: CAM.beat[1], fov: 34, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
  const box = (w, h, d, col, o) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(col, o));
  const polyline = (pts, col, op = 1) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op })); dyn.add(l); return l; };
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  let mode0 = '', k0 = '', forks = [], glow = null, wave = null, tt = 0;
  function fork(x, col) {
    const g = new THREE.Group(), base = box(0.36, 0.14, 0.2, 0x9a6a3a); base.position.y = 0.07; g.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 12), mat(0xb8bcc4, { metalness: 0.8, roughness: 0.25 })); stem.position.y = 0.2; g.add(stem);
    const prongs = [-1, 1].map(sg => { const p = box(0.022, 0.38, 0.022, col, { metalness: 0.8, roughness: 0.25 }); p.position.set(sg * 0.035, 0.45, 0); g.add(p); return p; });
    const bridge = box(0.092, 0.022, 0.022, col, { metalness: 0.8, roughness: 0.25 }); bridge.position.y = 0.26; g.add(bridge);
    g.position.x = x; dyn.add(g); return prongs;
  }
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.f2, st.D, st.eq, st.k, st.h0, st.x, st.hide]); if (key === k0) return; k0 = key;
    clear(dyn); forks = []; glow = null; wave = null; lb.forEach(l => l.show(false));
    if (M === 'beat') {
      forks = [fork(-0.45, 0xb8bcc4), fork(0.45, 0xc8a060)]; label(0, V(-0.45, 0.72, 0), '440 Hz'); label(1, V(0.45, 0.72, 0), N(st.f2, 1) + ' Hz');
      glow = new THREE.Mesh(new THREE.SphereGeometry(0.16, 28, 18), new THREE.MeshBasicMaterial({ color: 0x5aa0e0, transparent: true, opacity: 0.4 })); glow.position.set(0, 0.55, 0.15); dyn.add(glow);
    } else if (M === 'quake') {
      const C = V(0, 1.15, 0), R = 0.95, rc = R * 3481 / 6371, ri = R * 1221 / 6371;
      const disc = (r0, r1, col) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 96), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })); m.position.copy(C); dyn.add(m); };
      disc(rc, R, 0xd98c4a); disc(ri, rc, 0xf2c94c); disc(0, ri, 0xe8e0c0);
      const shell = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32, 0, Math.PI * 2, 0, Math.PI), mat(0x5a8ad0, { transparent: true, opacity: 0.12, depthWrite: false, side: THREE.BackSide })); shell.position.copy(C); dyn.add(shell);
      const P = (ang, r) => V(r * Math.sin(ang * Math.PI / 180), r * Math.cos(ang * Math.PI / 180), 0.002).add(C);
      label(0, P(0, R + 0.05), T(STR.quake)); label(1, P(-60, rc * 0.82), T(STR.outer)); label(3, P(-130, (rc + R) / 2), T(STR.mantle));
      const star = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: 0xc0392b })); star.position.copy(P(0, R)); dyn.add(star);
      const arcBand = (a0, a1, r, col) => { const pts = []; for (let a = a0; a <= a1 + 1e-9; a += 1) pts.push(P(a, r)); polyline(pts, col); };
      arcBand(103, 140, R + 0.02, 0x2f6fae); arcBand(103, 180, R + 0.04, 0xc0392b);
      const stn = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.07, 12), mat(0x2e8b57)); stn.position.copy(P(st.D, R + 0.035)); stn.rotation.z = -st.D * Math.PI / 180; dyn.add(stn); label(2, P(st.D, R + 0.11), T(STR.station));
      if (!st.hide) {
        const ray = (D, rmin, col) => { const a0 = 0, a1 = D, A = P(a0, R), B = P(a1, R), m = P(D / 2, 1), cm = 2 * rmin - Math.cos(D / 2 * Math.PI / 180) * R, Cc = C.clone().add(m.clone().sub(C).normalize().multiplyScalar(cm)), pts = [];
          for (let t = 0; t <= 1.0001; t += 0.02) pts.push(A.clone().multiplyScalar((1 - t) ** 2).add(Cc.clone().multiplyScalar(2 * t * (1 - t))).add(B.clone().multiplyScalar(t * t)));
          polyline(pts, col); };
        const rminMantle = D => R * (Math.cos(D / 2 * Math.PI / 180) - (Math.cos(51.5 * Math.PI / 180) - 3481 / 6371) * (D / 103) ** 2);
        for (let D = 20; D <= 100; D += 20) { ray(D, rminMantle(D), 0x7fa8d8); }
        if (st.D > 0 && st.D <= 103) { ray(st.D, rminMantle(st.D), 0x2f6fae); }
        if (st.D >= 140) ray(st.D, R * (0.62 - 0.5 * (st.D - 140) / 40), 0x2f6fae);
      }
    } else if (M === 'locate') {
      const sc = 1 / 200, O = V(-0.75, 0, -0.65), P = q => V(q[0] * sc, 0.06, q[1] * sc).add(O);
      const ground = box(2.2, 0.06, 1.8, 0x8fae6a); ground.position.set(0, 0.03, 0); dyn.add(ground);
      ST.forEach((p, i) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.18, 10), mat(0x3a3f4a)); t.position.copy(P(p)).add(V(0, 0.09, 0)); dyn.add(t); label(i, P(p).add(V(0, 0.2, 0)), 'S' + (i + 1)); });
      if (!st.hide) for (let i = 0; i < st.k; i++) { const d = dist(ST[i], EQ[st.eq]) * sc, ring = new THREE.Mesh(new THREE.TorusGeometry(d, 0.006, 6, 120), new THREE.MeshBasicMaterial({ color: [0x2f6fae, 0xc0392b, 0x8e44ad][i] })); ring.rotation.x = Math.PI / 2; ring.position.copy(P(ST[i])).add(V(0, 0.004, 0)); dyn.add(ring); }
      if (!st.hide && st.k === 3) { const e = new THREE.Mesh(new THREE.OctahedronGeometry(0.045), new THREE.MeshBasicMaterial({ color: 0xf1c40f })); e.position.copy(P(EQ[st.eq])).add(V(0, 0.05, 0)); dyn.add(e); label(3, P(EQ[st.eq]).add(V(0, 0.14, 0)), T(STR.quake)); }
    } else {
      const L = 2.4, x0 = -L / 2, zs = 1 / 6000 * 0.7, X = x => x0 + x / 100 * L;
      const shape = new THREE.Shape(); shape.moveTo(X(0), 0); for (let x = 0; x <= 100; x += 2) shape.lineTo(X(x), 0.75 - hAt(st.h0, x) * zs); shape.lineTo(X(100) + 0.15, 0.8); shape.lineTo(X(100) + 0.15, 0); shape.lineTo(X(0), 0);
      const bed = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.6, bevelEnabled: false }), mat(0x8a6a3a)); bed.position.z = -0.3; dyn.add(bed);
      const water = box(L, 0.75 - (0.75 - st.h0 * zs), 0.6, 0x2f6fae, { transparent: true, opacity: 0.28, depthWrite: false }); water.scale.y = 1; water.geometry = new THREE.BoxGeometry(L, st.h0 * zs, 0.6); water.position.set(0, 0.75 - st.h0 * zs / 2, 0); dyn.add(water);
      label(0, V(X(100) + 0.05, 0.86, 0.3), T(STR.coast));
      if (!st.hide) { const w = tsu(st.h0, st.x), hgt = 0.02 + w.A * 0.018, wid = Math.max(0.03, w.lam / 1000 * L * 0.5), g = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.6, 32, 1, false, 0, Math.PI), mat(0x1f5fa0, { transparent: true, opacity: 0.8 }));
        g.rotation.x = Math.PI / 2; g.rotation.y = Math.PI / 2; g.scale.set(wid / 2, 1, hgt); g.position.set(X(st.x), 0.75, 0); dyn.add(g); wave = g; }
    }
  }
  bench.onFrame(dt => {
    tt += dt; const st = flat.state;
    if (st.mode === 'beat' && forks.length) {
      const a = 0.004 * Math.sin(tt * 60); forks[0].forEach((p, i) => { p.position.x = (i ? 1 : -1) * (0.035 + a); }); forks[1].forEach((p, i) => { p.position.x = (i ? 1 : -1) * (0.035 + a * Math.cos(tt)); });
      if (glow) { const e = st.hide ? 0.6 : Math.abs(Math.cos(Math.PI * beat(st.f2).fb * tt)); glow.scale.setScalar(0.4 + 0.8 * e); glow.material.opacity = 0.1 + 0.45 * e; }
    }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.seism3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
