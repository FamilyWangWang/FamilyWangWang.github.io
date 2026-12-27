/* Alltagsphysik 6 (Kl. 7–10): Ganzkörperspiegel, Überholen, LED-Vorwiderstand, Batterien in Reihe und parallel.
   mode 'spiegel': person erw (H 180 cm, eye 170) or kind (H 120, eye 110); mirror bottom edge u (0–150 cm, step 5), length l (30–150, step 10),
                   distance d (50–300 cm, step 50). Visible body from 2u − eye to 2(u + l) − eye (independent of d).
   mode 'ueber': car 100 km/h (4.5 m) overtakes a lorry (18 m) at vL (30–80 km/h, step 10); gaps 20 m before and after → 62.5 m relative;
                 t = 62.5 / Δv, s = v·t; with oncoming traffic at 100 km/h the free view needed is 2·s.
   mode 'led': battery ub 9 V or 5 V, LED 2 V, max 20 mA; resistor r (0–600 Ω, step 50); I = (ub − 2) / r.
   mode 'zellen': n cells (1–4) of 1.5 V / 2000 mAh, schaltung 'reihe' or 'parallel'.
   apply(cfg) keys: mode, person, u, l, d, vL, ub, r, n, schaltung, hide, reset, locked
   seen: 'sp:<person>:<u>:<l>' · 'ue:<vL>' · 'le:<ub>:<r>' · 'ze:<schaltung>:<n>'
   Registers window.Sims.alltag6_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
const PERS = { erw: { H: 180, e: 170 }, kind: { H: 120, e: 110 } };
export function sicht(person, u, l) { const { H, e } = PERS[person]; const lo = 2 * u - e, hi = 2 * (u + l) - e; return { lo, hi, a: Math.max(0, lo), b: Math.min(H, hi), full: lo <= 0 && hi >= H, H, e }; }
export function ueber(vL) { const dv = (100 - vL) / 3.6, t = 62.5 / dv, s = 100 / 3.6 * t; return { t, s, w: 2 * s }; }
export const ledI = (ub, r) => r === 0 ? Infinity : (ub - 2) / r * 1000;
export const zellen = (sch, n) => sch === 'reihe' ? { U: 1.5 * n, C: 2000 } : { U: 1.5, C: 2000 * n };
const STR = {
  person: L3('Vor dem Spiegel steht', '站在镜子前的是', 'In front of the mirror stands'), personO: { erw: L3('Erwachsener (180 cm)', '成人（180 cm）', 'adult (180 cm)'), kind: L3('Kind (120 cm)', '儿童（120 cm）', 'child (120 cm)') },
  u: L3('Unterkante des Spiegels', '镜子下沿高度', 'Bottom edge of the mirror'), l: L3('Spiegellänge', '镜子长度', 'Mirror length'), d: L3('Abstand zum Spiegel', '到镜子的距离', 'Distance to the mirror'),
  vL: L3('Geschwindigkeit des Lkw', '卡车的速度', 'Speed of the lorry'),
  ub: L3('Spannungsquelle', '电源', 'Power source'), ubO: { 9: L3('9-V-Block', '9 V 电池', '9 V battery'), 5: L3('USB (5 V)', 'USB（5 V）', 'USB (5 V)') }, r: L3('Vorwiderstand', '串联电阻', 'Series resistor'),
  n: L3('Anzahl der Zellen', '电池节数', 'Number of cells'), schaltung: L3('Schaltung', '连接方式', 'Connection'), schO: { reihe: L3('in Reihe', '串联', 'in series'), parallel: L3('parallel', '并联', 'in parallel') },
  roS: L3('Im Spiegel sichtbar: {a} cm bis {b} cm über dem Boden · {z}', '镜中可见：离地 {a} cm 到 {b} cm · {z}', 'visible in the mirror: {a} cm to {b} cm above the floor · {z}'),
  ganz: L3('ganzer Körper zu sehen', '能看到全身', 'whole body visible'), teil: L3('nicht der ganze Körper', '看不到全身', 'not the whole body'), nichts: L3('Vom Körper ist nichts zu sehen.', '看不到身体的任何部分。', 'No part of the body is visible.'),
  roU: L3('Überholzeit {t} s · Überholweg {s} m · nötige freie Sicht bei Gegenverkehr (100 km/h): {w} m', '超车时间 {t} s · 超车距离 {s} m · 有对向来车（100 km/h）时所需视距：{w} m', 'overtaking time {t} s · overtaking distance {s} m · clear view needed with oncoming traffic (100 km/h): {w} m'),
  roL: L3('Strom {i} mA · {z}', '电流 {i} mA · {z}', 'current {i} mA · {z}'), ok: L3('die LED leuchtet', 'LED 正常发光', 'the LED lights up'), kaputt: L3('zu viel Strom – die LED brennt durch', '电流过大——LED 被烧坏', 'too much current – the LED burns out'),
  roL0: L3('ohne Widerstand: riesiger Strom – die LED brennt sofort durch', '没有电阻：电流极大——LED 立刻烧坏', 'no resistor: huge current – the LED burns out at once'),
  roZ: L3('Spannung {u} V · Kapazität {c} mAh · gespeicherte Energie {e} Wh', '电压 {u} V · 容量 {c} mAh · 储存能量 {e} Wh', 'voltage {u} V · capacity {c} mAh · stored energy {e} Wh'),
  tS: L3('Strahlengang am Spiegel (Seitenansicht)', '镜子处的光路（侧视）', 'Ray path at the mirror (side view)'), tU: L3('Überholweg und Geschwindigkeit des Lkw', '超车距离与卡车速度', 'Overtaking distance and speed of the lorry'),
  tL: L3('Strom durch die LED', '通过 LED 的电流', 'Current through the LED'), tZ: L3('Batterie aus Zellen', '由单节电池组成的电池组', 'A battery made of cells'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'spiegel', person: 'erw', u: 40, l: 90, d: 100, vL: 80, ub: 9, r: 600, n: 2, schaltung: 'parallel', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.person = sg('person', ['erw', 'kind'], o => T(STR.personO[o])); ctl.u = sl('u', 0, 150, 5, v => N(v, 0) + ' cm'); ctl.l = sl('l', 30, 150, 10, v => N(v, 0) + ' cm'); ctl.d = sl('d', 50, 300, 50, v => N(v, 0) + ' cm');
    ctl.vL = sl('vL', 30, 80, 10, v => N(v, 0) + ' km/h');
    ctl.ub = sg('ub', [9, 5], o => T(STR.ubO[o])); ctl.r = sl('r', 0, 600, 50, v => N(v, 0) + ' Ω');
    ctl.schaltung = sg('schaltung', ['reihe', 'parallel'], o => T(STR.schO[o])); ctl.n = sl('n', 1, 4, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ spiegel: ['person', 'u', 'l', 'd'], ueber: ['vL'], led: ['ub', 'r'], zellen: ['schaltung', 'n'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'spiegel') { see(`sp:${st.person}:${st.u}:${st.l}`); const v = sicht(st.person, st.u, st.l); ro = v.b <= v.a ? T(STR.nichts) : T(STR.roS).replace('{a}', N(v.a, 0)).replace('{b}', N(v.b, 0)).replace('{z}', T(v.full ? STR.ganz : STR.teil)); }
    else if (Mo === 'ueber') { see(`ue:${st.vL}`); const u = ueber(st.vL); ro = T(STR.roU).replace('{t}', N(Math.round(u.t * 100) / 100, 2)).replace('{s}', N(Math.round(u.s), 0)).replace('{w}', N(Math.round(u.w), 0)); }
    else if (Mo === 'led') { see(`le:${st.ub}:${st.r}`); const i = ledI(st.ub, st.r); ro = st.r === 0 ? T(STR.roL0) : T(STR.roL).replace('{i}', f1(i)).replace('{z}', T(i <= 20.0001 ? STR.ok : STR.kaputt)); }
    else { see(`ze:${st.schaltung}:${st.n}`); const z = zellen(st.schaltung, st.n); ro = T(STR.roZ).replace('{u}', f1(z.U)).replace('{c}', N(z.C, 0)).replace('{e}', N(z.U * z.C / 1000, 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ spiegel: 'tS', ueber: 'tU', led: 'tL', zellen: 'tZ' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'spiegel') {
      const k = 0.65, Y = h => 160 - h * k, X = c => 300 - c * 0.8, v = sicht(st.person, st.u, st.l), px = X(st.d);
      line(20, 160, 320, 160, 'stroke:var(--muted)'); line(300, Y(st.u), 300, Y(st.u + st.l), 'stroke:#2f6fae;stroke-width:4');
      line(px, 160, px, Y(v.H), 'stroke:var(--text);stroke-width:5;stroke-linecap:round'); s.el('circle', { cx: px, cy: Y(v.e), r: 2.5, style: 'fill:#d0632c' });
      if (st.hide) return;
      [st.u, st.u + st.l].forEach((m, i) => { const tgt = i ? v.hi : v.lo; line(px, Y(v.e), 300, Y(m), 'stroke:#d0632c'); line(300, Y(m), 300 + (px - 300) * (tgt < 0 ? m / (m - tgt) : 1), Y(Math.max(0, tgt)), 'stroke:#d0632c;stroke-dasharray:3 2'); });
      if (v.b > v.a) line(px - 6, Y(v.a), px - 6, Y(v.b), 'stroke:#2a9d5a;stroke-width:3');
    } else if (Mo === 'ueber') {
      const X = vL => 40 + (vL - 30) / 50 * 270, Y = sv => 145 - sv / 700 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)');
      [30, 40, 50, 60, 70, 80].forEach(v => tx(X(v), 155, N(v, 0), 7)); [0, 300, 600].forEach(v => tx(36, Y(v) + 3, N(v, 0), 7, 'end')); tx(310, 165, 'km/h', 7, 'end'); tx(44, 24, 'm', 7, 'start');
      if (st.hide) { tx(X(st.vL), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      [['s', '#2f6fae'], ['w', '#d0632c']].forEach(([k, c]) => { let d = ''; for (let v = 30; v <= 80; v += 1) d += (v > 30 ? 'L' : 'M') + X(v) + ',' + Y(Math.min(700, ueber(v)[k])); s.el('path', { d, style: `fill:none;stroke:${c};stroke-width:1.6` }); s.el('circle', { cx: X(st.vL), cy: Y(Math.min(700, ueber(st.vL)[k])), r: 3.5, style: `fill:${c}` }); });
      tx(60, 40, T(L3('Sichtweite', '视距', 'clear view')), 7.5, 'start', '#d0632c', 600); tx(60, 52, T(L3('Überholweg', '超车距离', 'overtaking distance')), 7.5, 'start', '#2f6fae', 600);
    } else if (Mo === 'led') {
      const X = r => 40 + r / 600 * 270, Y = i => 145 - Math.min(i, 60) / 60 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)');
      [0, 200, 400, 600].forEach(r => tx(X(r), 155, N(r, 0), 7)); [0, 20, 40, 60].forEach(i => tx(36, Y(i) + 3, N(i, 0), 7, 'end')); tx(310, 165, 'Ω', 7, 'end'); tx(44, 24, 'mA', 7, 'start');
      line(40, Y(20), 310, Y(20), 'stroke:#d0632c;stroke-dasharray:3 2'); tx(306, Y(20) - 3, '20 mA', 7, 'end', '#d0632c', 600);
      if (st.hide) { tx(X(st.r), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let r = 20; r <= 600; r += 5) d += (r > 20 ? 'L' : 'M') + X(r) + ',' + Y(ledI(st.ub, r)); s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.6' });
      s.el('circle', { cx: X(st.r), cy: Y(ledI(st.ub, st.r)), r: 3.5, style: 'fill:var(--text)' });
    } else {
      const ser = st.schaltung === 'reihe';
      for (let i = 0; i < st.n; i++) { const x = ser ? 70 + i * 50 : 150, y = ser ? 70 : 35 + i * 30; s.el('rect', { x, y, width: 40, height: 18, rx: 3, style: 'fill:#2f6fae' }); s.el('rect', { x: x + 40, y: y + 5, width: 4, height: 8, style: 'fill:#2f6fae' }); tx(x + 20, y + 12.5, N(1.5, 1) + ' V', 7, 'middle', '#fff', 600);
        if (!ser) { line(140, y + 9, 150, y + 9, 'stroke:var(--text)'); line(194, y + 9, 204, y + 9, 'stroke:var(--text)'); } }
      if (!ser) { line(140, 44, 140, 44 + (st.n - 1) * 30, 'stroke:var(--text)'); line(204, 44, 204, 44 + (st.n - 1) * 30, 'stroke:var(--text)'); }
      if (st.hide) return;
      const z = zellen(st.schaltung, st.n); tx(170, 160, f1(z.U) + ' V · ' + N(z.C, 0) + ' mAh', 10, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'person', 'u', 'l', 'd', 'vL', 'ub', 'r', 'n', 'schaltung'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { spiegel: [V3(0.32, 0.16, 0.34), V3(0.02, 0.09, 0)], ueber: [V3(0.0, 0.28, 0.42), V3(0, 0, 0)], led: [V3(0.05, 0.22, 0.3), V3(0, 0.02, 0)], zellen: [V3(0.05, 0.2, 0.3), V3(0, 0.02, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.spiegel[0], target: CAM.spiegel[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const lineP = (pts, color, dashed = false) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.008, gapSize: 0.005 }) : new THREE.LineBasicMaterial({ color })); if (dashed) l.computeLineDistances(); dyn.add(l); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.person, st.u, st.l, st.d, st.vL, st.ub, st.r, st.n, st.schaltung, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'spiegel') {
      const c = 0.001, v = sicht(st.person, st.u, st.l), mx = -0.1, px = mx + st.d * c * 0.5;
      add(new THREE.BoxGeometry(0.4, 0.002, 0.2), mat(0xcbb89a, { roughness: 0.9 }), 0.05, -0.001, 0); add(new THREE.BoxGeometry(0.004, 0.22, 0.2), mat(0xeeeae2), mx - 0.004, 0.11, 0);
      add(new THREE.BoxGeometry(0.003, st.l * c, 0.05), mat(0xbfd8ee, { metalness: 0.8, roughness: 0.05 }), mx, (st.u + st.l / 2) * c, 0);
      add(new THREE.CylinderGeometry(0.012, 0.01, (v.H - 25) * c, 14), mat(0xd0632c), px, (v.H - 25) * c / 2, 0); add(new THREE.SphereGeometry(0.011, 14, 10), mat(0xe8b89a), px, (v.H - 11) * c, 0);
      const eye = V3(px - 0.009, v.e * c, 0);
      if (!st.hide) { [st.u, st.u + st.l].forEach((m, i) => { const hit = V3(mx + 0.002, m * c, 0), tgt = i ? v.hi : v.lo; lineP([eye, hit], 0xd0632c); lineP([hit, V3(mx + 0.002 + (px - 0.012 - mx) * (tgt < 0 ? m / (m - tgt) : 1), Math.max(0, tgt) * c, 0)], 0xd0632c, true); });
        if (v.b > v.a) add(new THREE.BoxGeometry(0.004, (v.b - v.a) * c, 0.004), mat(0x2a9d5a), px - 0.02, (v.a + v.b) / 2 * c, 0.02);
        label(0, V3(mx, (st.u + st.l) * c + 0.005, 0), N(st.l, 0) + ' cm'); label(1, V3(px - 0.02, v.b * c + 0.01, 0.02), T(v.full ? STR.ganz : STR.teil)); }
    } else if (Mo === 'ueber') {
      const k = 0.0011, u = ueber(st.vL), x0 = -0.22;
      add(new THREE.BoxGeometry(0.5, 0.002, 0.06), mat(0x55585c, { roughness: 0.9 }), 0, 0, 0);
      for (let i = 0; i < 12; i++) add(new THREE.BoxGeometry(0.02, 0.0025, 0.0015), mat(0xffffff), -0.24 + i * 0.043, 0.001, 0);
      const lorry = (x, ghost) => add(new THREE.BoxGeometry(18 * k, 0.012, 0.02), mat(0xd09a2c, ghost ? { transparent: true, opacity: 0.3 } : {}), x + 9 * k, 0.007, 0.015);
      const car = (x, ghost) => add(new THREE.BoxGeometry(Math.max(4.5 * k, 0.008), 0.008, 0.016), mat(0x2f6fae, ghost ? { transparent: true, opacity: 0.35 } : {}), x, 0.005, ghost ? 0.015 : 0.015);
      lorry(x0 + 24.5 * k, false); car(x0, false);
      const lEnd = x0 + 24.5 * k + st.vL / 3.6 * u.t * k; if (!st.hide) { lorry(lEnd, true); car(x0 + u.s * k, true); }
      if (!st.hide) add(new THREE.BoxGeometry(0.008, 0.008, 0.016), mat(0x9a3a3a), Math.min(0.24, x0 + u.w * k), 0.005, -0.015);
      if (!st.hide) { lineP([V3(x0, 0.025, 0.015), V3(x0 + u.s * k, 0.025, 0.015)], 0x2f6fae); label(0, V3(x0 + u.s * k / 2, 0.03, 0.015), 's = ' + N(Math.round(u.s), 0) + ' m'); label(1, V3(Math.min(0.24, x0 + u.w * k), 0.015, -0.015), T(L3('Gegenverkehr', '对向来车', 'oncoming car'))); }
    } else if (Mo === 'led') {
      const i = ledI(st.ub, st.r), ok = st.r > 0 && i <= 20.0001;
      add(new THREE.BoxGeometry(0.06, 0.04, 0.03), mat(st.ub === 9 ? 0x333a44 : 0x777777), -0.1, 0.02, 0); label(0, V3(-0.1, 0.045, 0), st.ub + ' V');
      if (st.r > 0) { add(new THREE.CylinderGeometry(0.005, 0.005, 0.03, 12), mat(0xd8c49a), 0, 0.01, 0.03).rotation.z = Math.PI / 2; label(1, V3(0, 0.025, 0.03), N(st.r, 0) + ' Ω'); }
      else lineP([V3(-0.015, 0.01, 0.03), V3(0.015, 0.01, 0.03)], 0x888888);
      const glow = st.hide ? 0 : ok ? i / 20 : 0;
      add(new THREE.SphereGeometry(0.01, 14, 10), new THREE.MeshStandardMaterial({ color: !st.hide && !ok ? 0x3a2a2a : 0xff5040, emissive: 0xff2010, emissiveIntensity: glow, transparent: true, opacity: 0.85 }), 0.09, 0.02, 0);
      add(new THREE.CylinderGeometry(0.01, 0.01, 0.012, 14), new THREE.MeshStandardMaterial({ color: !st.hide && !ok ? 0x3a2a2a : 0xff5040, emissive: 0xff2010, emissiveIntensity: glow }), 0.09, 0.008, 0);
      lineP([V3(-0.07, 0.03, 0), V3(-0.04, 0.01, 0.03), V3(-0.015, 0.01, 0.03)], 0xd03030); lineP([V3(0.015, 0.01, 0.03), V3(0.08, 0.005, 0.01)], 0xd03030); lineP([V3(-0.07, 0.01, -0.01), V3(0.09, 0.002, -0.02), V3(0.095, 0.002, 0)], 0x303030);
      if (!st.hide && !ok) label(2, V3(0.09, 0.04, 0), '✗');
    } else {
      const ser = st.schaltung === 'reihe', z = zellen(st.schaltung, st.n);
      for (let i = 0; i < st.n; i++) { const x = ser ? (i - (st.n - 1) / 2) * 0.052 : 0, zz = ser ? 0 : (i - (st.n - 1) / 2) * 0.03;
        const c = add(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 18), mat(0x2f6fae), x, 0.013, zz); c.rotation.z = Math.PI / 2;
        const tip = add(new THREE.CylinderGeometry(0.004, 0.004, 0.004, 10), mat(0xbbbbbb, { metalness: 0.7 }), x + 0.027, 0.013, zz); tip.rotation.z = Math.PI / 2; }
      if (!ser) { lineP([V3(-0.03, 0.013, -(st.n - 1) * 0.015), V3(-0.03, 0.013, (st.n - 1) * 0.015)], 0x303030); lineP([V3(0.032, 0.013, -(st.n - 1) * 0.015), V3(0.032, 0.013, (st.n - 1) * 0.015)], 0xd03030); }
      if (!st.hide) label(0, V3(0, 0.04, 0), f1(z.U) + ' V · ' + N(z.C, 0) + ' mAh');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag6_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
