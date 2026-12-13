/* Mix 10 (Kl. 7–9): Zinseszins, Reiskörner auf dem Schachbrett, Winkel zwischen Uhrzeigern, Vorgabe auf der Laufbahn.
   mode 'zins': 1000 € start, interest p (1–8 %, step 1), years n (0–30); K = 1000 · (1 + p/100)^n.
   mode 'reis': chessboard field k (1–64); grains on field 2^(k−1), total 2^k − 1 (0.02 g per grain).
   mode 'uhr': time h (1–12) : m (0–55, step 5); angle between hands = |30h − 5.5m| reduced to 0–180°.
   mode 'bahn': lane k (1–8), race 200 or 400 m; lane width 1.22 m, inner radius r1 = 36.8 m;
                head start = (number of curves) · π · 1.22 · (k − 1).
   apply(cfg) keys: mode, p, n, k, h, m, bahn, strecke, hide, reset, locked
   seen: 'zi:<p>:<n>' · 'rk:<k>' · 'uh:<h>:<m>' · 'ba:<strecke>:<bahn>'
   Registers window.Sims.mix10_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from './wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180;
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const big = x => { if (x < 1e7) return N(x, 0); const e = Math.floor(Math.log10(x)), mnt = x / 10 ** e; return '≈ ' + N(Math.round(mnt * 10) / 10, 1) + ' · 10' + String(e).split('').map(c => SUP[c]).join(''); };
export const kap = (p, n) => 1000 * (1 + p / 100) ** n;
export function uhrWinkel(h, m) { let a = Math.abs(30 * (h % 12) - 5.5 * m) % 360; return a > 180 ? 360 - a : a; }
export const vorgabe = (strecke, k) => (strecke === 400 ? 2 : 1) * Math.PI * 1.22 * (k - 1);
const STR = {
  p: L3('Zinssatz', '利率', 'Interest rate'), n: L3('Jahre', '年数', 'Years'), k: L3('Feld', '格子', 'Square'),
  h: L3('Stunde', '小时', 'Hour'), m: L3('Minute', '分钟', 'Minute'), bahn: L3('Bahn', '跑道', 'Lane'), strecke: L3('Strecke', '距离', 'Distance'),
  roZ: L3('Guthaben nach {n} Jahren: {k} € · Zinsen im letzten Jahr: {z} €', '{n} 年后的存款：{k} € · 最后一年的利息：{z} €', 'balance after {n} years: {k} € · interest in the last year: {z} €'),
  roR: L3('Feld {k}: {g} Körner · auf den Feldern 1 bis {k} zusammen: {s} Körner (≈ {w})', '第 {k} 格：{g} 粒 · 第 1 到第 {k} 格共：{s} 粒（≈ {w}）', 'square {k}: {g} grains · squares 1 to {k} together: {s} grains (≈ {w})'),
  roU: L3('{t} Uhr · Winkel zwischen den Zeigern: {a}°', '{t} · 两针夹角：{a}°', '{t} · angle between the hands: {a}°'),
  roB: L3('Bahn {k}: Kurvenradius {r} m · Vorgabe {v} m', '第 {k} 道：弯道半径 {r} m · 前伸距离 {v} m', 'lane {k}: curve radius {r} m · head start {v} m'),
  tZ: L3('Guthaben Jahr für Jahr', '逐年的存款', 'Balance year by year'), tR: L3('Körner pro Feld (Zehnerpotenzen)', '每格米粒数（10 的幂）', 'Grains per square (powers of ten)'), tU: L3('Die Uhr', '时钟', 'The clock'), tB: L3('Die Kurve der Laufbahn', '跑道的弯道', 'The curve of the track'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const mass = g => { const kg = g * 0.02 / 1000; return kg < 1 ? N(Math.round(kg * 1000), 0) + ' g' : kg < 1000 ? f1(kg) + ' kg' : big(kg / 1000) + ' t'; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'zins', p: 5, n: 0, k: 1, h: 12, m: 0, bahn: 1, strecke: 400, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.p = sl('p', 1, 8, 1, v => N(v, 0) + ' %'); ctl.n = sl('n', 0, 30, 1, v => N(v, 0));
    ctl.k = sl('k', 1, 64, 1, v => N(v, 0));
    ctl.h = sl('h', 1, 12, 1, v => N(v, 0)); ctl.m = sl('m', 0, 55, 5, v => N(v, 0));
    ctl.strecke = sg('strecke', [200, 400], o => N(o, 0) + ' m'); ctl.bahn = sl('bahn', 1, 8, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ zins: ['p', 'n'], reis: ['k'], uhr: ['h', 'm'], bahn: ['strecke', 'bahn'] })[st.mode];
  const timeStr = () => st.h + ':' + String(st.m).padStart(2, '0');
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'zins') { see(`zi:${st.p}:${st.n}`); const K = kap(st.p, st.n), Z = st.n ? K - kap(st.p, st.n - 1) : 0; ro = T(STR.roZ).replace('{n}', N(st.n, 0)).replace('{k}', N(K, 2)).replace('{z}', N(Z, 2)); }
    else if (Mo === 'reis') { see(`rk:${st.k}`); const g = 2 ** (st.k - 1), s = 2 ** st.k - 1; ro = T(STR.roR).replaceAll('{k}', N(st.k, 0)).replace('{g}', big(g)).replace('{s}', big(s)).replace('{w}', mass(s)); }
    else if (Mo === 'uhr') { see(`uh:${st.h}:${st.m}`); ro = T(STR.roU).replace('{t}', timeStr()).replace('{a}', f1(uhrWinkel(st.h, st.m))); }
    else { see(`ba:${st.strecke}:${st.bahn}`); ro = T(STR.roB).replace('{k}', N(st.bahn, 0)).replace('{r}', N(36.8 + 1.22 * (st.bahn - 1), 2)).replace('{v}', N(vorgabe(st.strecke, st.bahn), 2)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ zins: 'tZ', reis: 'tR', uhr: 'tU', bahn: 'tB' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'zins') {
      const X = n => 40 + n / 30 * 270, Y = K => 145 - K / 10000 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)');
      [0, 10, 20, 30].forEach(n => tx(X(n), 155, N(n, 0), 7)); [0, 2000, 5000, 10000].forEach(K => tx(36, Y(K) + 3, N(K, 0), 7, 'end')); tx(310, 165, T(STR.n), 7, 'end'); tx(44, 24, '€', 7, 'start');
      line(40, Y(2000), 310, Y(2000), 'stroke:#2a9d5a;stroke-dasharray:3 2');
      if (st.hide) { tx(X(st.n) + 6, 90, '?', 16, 'middle', 'var(--text)', 700); return; }
      for (let n = 0; n <= st.n; n++) { const K = Math.min(10000, kap(st.p, n)); s.el('rect', { x: X(n) - 3, y: Y(K), width: 6, height: 145 - Y(K), style: `fill:${n === st.n ? '#d0632c' : '#e8c040'}` }); }
    } else if (Mo === 'reis') {
      const X = k => 40 + (k - 1) / 63 * 270, Y = e => 145 - e / 20 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)');
      [1, 16, 32, 48, 64].forEach(k => tx(X(k), 155, N(k, 0), 7)); [0, 5, 10, 15, 20].forEach(e => tx(36, Y(e) + 3, '10' + String(e).split('').map(c => SUP[c]).join(''), 7, 'end'));
      if (st.hide) { tx(X(st.k), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      for (let k = 1; k <= st.k; k++) { const e = (k - 1) * Math.log10(2); s.el('rect', { x: X(k) - 1.6, y: Y(e), width: 3.2, height: Math.max(0.5, 145 - Y(e)), style: `fill:${k === st.k ? '#d0632c' : '#e8c040'}` }); }
    } else if (Mo === 'uhr') {
      const O = [170, 95], R = 62;
      s.el('circle', { cx: O[0], cy: O[1], r: R, style: 'fill:none;stroke:var(--text);stroke-width:2' });
      for (let i = 1; i <= 12; i++) { const a = i * 30 * RAD; tx(O[0] + 0.82 * R * Math.sin(a), O[1] - 0.82 * R * Math.cos(a) + 3, String(i), 8, 'middle', 'var(--text)', 600); }
      if (st.hide) return;
      const ah = (30 * (st.h % 12) + 0.5 * st.m) * RAD, am = 6 * st.m * RAD;
      line(O[0], O[1], O[0] + 0.5 * R * Math.sin(ah), O[1] - 0.5 * R * Math.cos(ah), 'stroke:#2f6fae;stroke-width:4;stroke-linecap:round');
      line(O[0], O[1], O[0] + 0.72 * R * Math.sin(am), O[1] - 0.72 * R * Math.cos(am), 'stroke:#d0632c;stroke-width:2.5;stroke-linecap:round');
      tx(320, 160, f1(uhrWinkel(st.h, st.m)) + '°', 12, 'end', 'var(--text)', 700);
    } else {
      const O = [60, 160], sc = 2.4;
      for (let k = 1; k <= 9; k++) { const r = (36.5 + 1.22 * (k - 1)) * sc * 0.55; s.el('path', { d: `M${O[0] + r},${O[1]} A${r},${r} 0 0 0 ${O[0]},${O[1] - r}`, style: 'fill:none;stroke:var(--muted);stroke-width:0.8' }); }
      const r = (36.8 + 1.22 * (st.bahn - 1)) * sc * 0.55; s.el('path', { d: `M${O[0] + r},${O[1]} A${r},${r} 0 0 0 ${O[0]},${O[1] - r}`, style: 'fill:none;stroke:#d0632c;stroke-width:2' });
      if (!st.hide) tx(300, 60, '+ ' + N(vorgabe(st.strecke, st.bahn), 2) + ' m', 12, 'end', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'p', 'n', 'k', 'h', 'm', 'bahn', 'strecke'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { zins: [V3(0.05, 0.22, 0.42), V3(0, 0.08, 0)], reis: [V3(0.0, 0.32, 0.3), V3(0, 0.02, 0)], uhr: [V3(0, 0.12, 0.38), V3(0, 0.12, 0)], bahn: [V3(0.0, 0.42, 0.3), V3(0, 0, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.zins[0], target: CAM.zins[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.p, st.n, st.k, st.h, st.m, st.bahn, st.strecke, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'zins') {
      add(new THREE.BoxGeometry(0.5, 0.002, 0.14), mat(0x8a6a4a, { roughness: 0.8 }), 0, -0.001, 0);
      const coin = new THREE.CylinderGeometry(0.0055, 0.0055, 1, 16), gold = mat(0xd8b040, { metalness: 0.6, roughness: 0.3 }), hot = mat(0xd0632c, { metalness: 0.4 });
      if (!st.hide) for (let n = 0; n <= st.n; n++) { const h = Math.min(10000, kap(st.p, n)) / 10000 * 0.22, c = add(coin, n === st.n ? hot : gold, -0.21 + n * 0.014, h / 2, 0); c.scale.y = h; }
      if (!st.hide) label(0, V3(-0.21 + st.n * 0.014, Math.min(10000, kap(st.p, st.n)) / 10000 * 0.22 + 0.01, 0), N(Math.round(kap(st.p, st.n)), 0) + ' €');
      add(new THREE.BoxGeometry(0.44, 0.0008, 0.0008), mat(0x2a9d5a), 0, 0.044, 0.008);
    } else if (Mo === 'reis') {
      const c = 0.028;
      for (let i = 0; i < 64; i++) { const r = Math.floor(i / 8), q = r % 2 ? 7 - i % 8 : i % 8; add(new THREE.BoxGeometry(c, 0.004, c), mat((r + q) % 2 ? 0x3a3a3a : 0xe8e0cc), (q - 3.5) * c, 0.002, (3.5 - r) * c); }
      if (!st.hide) for (let k = 1; k <= st.k; k++) { const i = k - 1, r = Math.floor(i / 8), q = r % 2 ? 7 - i % 8 : i % 8, h = 0.12 * 2 ** (k - st.k); if (h < 0.0004) continue; add(new THREE.CylinderGeometry(c * 0.32, c * 0.4, h, 12), mat(k === st.k ? 0xf2ead2 : 0xd8cfa8), (q - 3.5) * c, 0.004 + h / 2, (3.5 - r) * c); }
      if (!st.hide) { const i = st.k - 1, r = Math.floor(i / 8), q = r % 2 ? 7 - i % 8 : i % 8; label(0, V3((q - 3.5) * c, 0.13, (3.5 - r) * c), big(2 ** (st.k - 1))); }
    } else if (Mo === 'uhr') {
      const R = 0.1, yc = 0.12;
      add(new THREE.CylinderGeometry(R, R, 0.012, 48), mat(0xf4f0e6), 0, yc, -0.006).rotation.x = Math.PI / 2;
      add(new THREE.TorusGeometry(R, 0.005, 10, 48), mat(0x555a60, { metalness: 0.5 }), 0, yc, 0);
      for (let i = 0; i < 12; i++) { const a = i * 30 * RAD; add(new THREE.BoxGeometry(0.004, 0.012, 0.002), mat(0x333333), 0.88 * R * Math.sin(a), yc + 0.88 * R * Math.cos(a), 0.001).rotation.z = -a; }
      if (!st.hide) { const ah = (30 * (st.h % 12) + 0.5 * st.m) * RAD, am = 6 * st.m * RAD;
        const hand = (len, w, a, col, z) => { const g = new THREE.Group(); g.position.set(0, yc, z); g.rotation.z = -a; dyn.add(g); add(new THREE.BoxGeometry(w, len, 0.002), mat(col), 0, len / 2, 0, g); };
        hand(0.055, 0.008, ah, 0x2f6fae, 0.003); hand(0.08, 0.005, am, 0xd0632c, 0.006); add(new THREE.CylinderGeometry(0.006, 0.006, 0.006, 12), mat(0x333333), 0, yc, 0.008).rotation.x = Math.PI / 2;
        label(0, V3(0, yc + R + 0.012, 0), f1(uhrWinkel(st.h, st.m)) + '°'); }
    } else {
      const sc = 0.0035;
      for (let k = 1; k <= 8; k++) { const r0 = (36.5 + 1.22 * (k - 1)) * sc, r1 = r0 + 1.22 * sc; const g = new THREE.RingGeometry(r0, r1, 64, 1, 0, Math.PI); g.rotateX(-Math.PI / 2); add(g, mat(k === st.bahn ? 0xd0632c : 0xb8553a, { side: THREE.DoubleSide, roughness: 0.9 }), 0, 0.001 + (k === st.bahn ? 0.0005 : 0), 0); }
      add(new THREE.BoxGeometry(0.36, 0.0008, 0.1), mat(0x5c9a4c, { roughness: 1 }), 0, 0, 0.05);
      const rr = (36.8 + 1.22 * (st.bahn - 1)) * sc, ang = Math.PI - (st.hide ? 0 : vorgabe(st.strecke, st.bahn) / (36.8 + 1.22 * (st.bahn - 1)));
      add(new THREE.CylinderGeometry(0.003, 0.003, 0.02, 8), mat(0x2f6fae), rr * Math.cos(ang), 0.01, -rr * Math.sin(ang));
      if (!st.hide) label(0, V3(rr * Math.cos(ang), 0.025, -rr * Math.sin(ang)), '+ ' + f1(vorgabe(st.strecke, st.bahn)) + ' m');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mix10_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
