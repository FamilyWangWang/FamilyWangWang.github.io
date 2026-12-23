/* Chemische Reaktionen (Kl. 7–8) – Feuer, Luft, konstante Massenverhältnisse, Wasser zerlegen (ES module).
   mode 'dreieck': campfire in a fire bowl. loesch: keins (burns) | decke (blanket: no oxygen) | wasser (cooled below the
       ignition temperature) | holz (fuel taken away). The fire burns only when all three sides of the fire triangle are there.
   mode 'kerze': a burning candle under an upturned glass of V = 0.25 … 1 L (step 0.25), time t = 0 … 30 s (step 1).
       Model: the oxygen share falls linearly, O₂ = 21 % − 5 % · t / (24 s · V/L); the flame goes out at 16 % O₂,
       i.e. after t_aus = 24 s · V/L (6 / 12 / 18 / 24 s).
   mode 'luft': 100 mL air pushed n times (n = 0 … 6) between two syringes over hot copper; copper binds oxygen
       (2 Cu + O₂ → 2 CuO). Gas volume V = 100 mL − 21 mL · (1 − 0.4ⁿ): 100 / 87.4 / 82.4 / 80.3 / 79.5 / 79.2 / 79.1 mL.
   mode 'span': glowing splint into a jar of air, oxygen or nitrogen: glows on / flares up into a flame / goes out.
   mode 'prop': iron + sulfur → iron sulfide (Fe + S → FeS). Fe 3.5 … 14 g (step 3.5), S 1 … 10 g (step 1).
       Mass ratio Fe : S = 7 : 4 (atom masses 56 : 32). Product, leftover iron or leftover sulfur from that ratio.
   mode 'wasser': Hofmann apparatus, t = 0 … 10 min (step 1): H₂ 4 mL/min at the minus pole, O₂ 2 mL/min at the plus pole.
       probe: keine | glimm (glowing splint at the O₂ tube: flares up) | knall (flame at the H₂ tube: squeaky pop).
   apply(cfg) keys: mode, loesch, V, t, n, gas, fe, s, tw, probe, hide, reset, locked
   seen: 'd:<loesch>' · 'k:<V>:<t>' · 'l:<n>' · 'g:<gas>' · 'p:<fe>:<s>' · 'w:<tw>:<probe>'
   Registers window.Sims.feuer3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  loesch: L3('Löschen', '灭火', 'Extinguish'), loeschO: { keins: L3('nichts tun', '不做什么', 'do nothing'), decke: L3('Löschdecke', '灭火毯', 'fire blanket'), wasser: L3('Wasser', '水', 'water'), holz: L3('Holz wegnehmen', '拿走木柴', 'remove the wood') },
  V: L3('Volumen des Glases (L)', '玻璃杯的容积（L）', 'Volume of the glass (L)'), t: L3('Zeit seit dem Überstülpen (s)', '罩上后的时间（s）', 'Time since covering (s)'),
  n: L3('Durchgänge über das heiße Kupfer', '通过热铜的次数', 'Passes over the hot copper'), gas: L3('Gas im Zylinder', '集气瓶中的气体', 'Gas in the jar'),
  gasO: { luft: L3('Luft', '空气', 'air'), o2: L3('Sauerstoff', '氧气', 'oxygen'), n2: L3('Stickstoff', '氮气', 'nitrogen') },
  fe: L3('Eisenpulver (g)', '铁粉（g）', 'Iron powder (g)'), s: L3('Schwefel (g)', '硫（g）', 'Sulfur (g)'),
  tw: L3('Zeit der Elektrolyse (min)', '电解时间（min）', 'Time of electrolysis (min)'), probe: L3('Nachweis', '检验', 'Test'),
  probeO: { keine: L3('keiner', '不检验', 'none'), glimm: L3('Glimmspan am Pluspol-Rohr', '带火星木条伸向正极管', 'glowing splint at the plus-pole tube'), knall: L3('Flamme am Minuspol-Rohr', '火焰靠近负极管', 'flame at the minus-pole tube') },
  roD: L3('{z} · {w}', '{z} · {w}', '{z} · {w}'),
  brennt: L3('Das Feuer brennt: Brennstoff, Sauerstoff und Zündtemperatur sind vorhanden.', '火在燃烧：可燃物、氧气和着火温度都具备。', 'The fire burns: fuel, oxygen and ignition temperature are all present.'),
  wD: L3('Die Decke hält den Sauerstoff fern – das Feuer erstickt.', '灭火毯隔绝了氧气——火被闷灭。', 'The blanket keeps the oxygen away – the fire is smothered.'),
  wW: L3('Das Wasser kühlt das Holz unter die Zündtemperatur – das Feuer erlischt.', '水把木柴冷却到着火温度以下——火熄灭了。', 'The water cools the wood below the ignition temperature – the fire goes out.'),
  wH: L3('Ohne Brennstoff kann nichts mehr brennen – das Feuer erlischt.', '没有可燃物，就没有东西能燃烧——火熄灭了。', 'Without fuel nothing can burn any more – the fire goes out.'),
  roK: L3('Glas {v} L · nach {t} s: Sauerstoffanteil {o} % · {f}', '玻璃杯 {v} L · {t} s 后：氧气含量 {o} % · {f}', 'glass {v} L · after {t} s: oxygen share {o} % · {f}'),
  fB: L3('die Kerze brennt', '蜡烛在燃烧', 'the candle burns'), fA: L3('die Kerze ist erloschen', '蜡烛已熄灭', 'the candle has gone out'),
  roL: L3('nach {n} Durchgängen: {v} mL Gas · {d} mL wurden vom Kupfer gebunden', '{n} 次后：气体 {v} mL · 铜结合了 {d} mL', 'after {n} passes: {v} mL gas · {d} mL has been bound by the copper'),
  roG: L3('Glimmspan in {g}: {r}', '带火星的木条伸入{g}：{r}', 'glowing splint in {g}: {r}'),
  rL: L3('glimmt weiter', '继续发红', 'keeps glowing'), rO: L3('flammt hell auf und brennt wieder', '复燃，重新燃起火焰', 'flares up brightly and burns again'), rN: L3('erlischt sofort', '立即熄灭', 'goes out at once'),
  roP: L3('{fe} g Eisen + {s} g Schwefel → {p} g Eisensulfid · {r}', '{fe} g 铁 + {s} g 硫 → {p} g 硫化亚铁 · {r}', '{fe} g iron + {s} g sulfur → {p} g iron sulfide · {r}'),
  rest0: L3('nichts bleibt übrig', '没有剩余', 'nothing is left over'), restFe: L3('{x} g Eisen bleiben übrig', '剩余 {x} g 铁', '{x} g iron is left over'), restS: L3('{x} g Schwefel bleiben übrig', '剩余 {x} g 硫', '{x} g sulfur is left over'),
  roW: L3('nach {t} min: Minuspol {h} mL Gas · Pluspol {o} mL Gas{p}', '{t} min 后：负极 {h} mL 气体 · 正极 {o} mL 气体{p}', 'after {t} min: minus pole {h} mL gas · plus pole {o} mL gas{p}'),
  pG: L3(' · der Glimmspan flammt auf: Sauerstoff', ' · 木条复燃：是氧气', ' · the splint flares up: oxygen'), pK: L3(' · ein leiser Knall („plopp“): Wasserstoff', ' · 轻微的爆鸣声（“噗”）：是氢气', ' · a quiet bang (“pop”): hydrogen'),
  tD: L3('Das Branddreieck', '燃烧三角形', 'The fire triangle'), tK: L3('Sauerstoffanteil unter dem Glas', '玻璃杯中的氧气含量', 'Oxygen share under the glass'), tL: L3('Gasvolumen in den Kolbenproben', '注射器中的气体体积', 'Gas volume in the syringes'),
  tG: L3('Zusammensetzung der Luft', '空气的组成', 'Composition of air'), tP: L3('Massen vorher und nachher', '反应前后的质量', 'Masses before and after'), tW: L3('Gasvolumen an den Polen', '两极的气体体积', 'Gas volume at the poles'),
  sB: L3('Brennstoff', '可燃物', 'fuel'), sO: L3('Sauerstoff', '氧气', 'oxygen'), sZ: L3('Zündtemperatur', '着火温度', 'ignition temperature'),
  gr: L3('Kerze erlischt bei 16 %', '16 % 时蜡烛熄灭', 'candle goes out at 16 %'), n2: L3('Stickstoff 78 %', '氮气 78 %', 'nitrogen 78 %'), o2: L3('Sauerstoff 21 %', '氧气 21 %', 'oxygen 21 %'), ar: L3('Argon und andere 1 %', '氩气等 1 %', 'argon and others 1 %'),
  vor: L3('vorher', '反应前', 'before'), nach: L3('nachher', '反应后', 'after'), FeS: L3('Eisensulfid', '硫化亚铁', 'iron sulfide'), Fe: L3('Eisen', '铁', 'iron'), S: L3('Schwefel', '硫', 'sulfur'),
  minus: L3('Minuspol', '负极', 'minus pole'), plus: L3('Pluspol', '正极', 'plus pole'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
export const tAus = v => 24 * v;
export const o2Share = (v, t) => Math.max(16, 21 - 5 * t / tAus(v));
export const burns = (v, t) => t < tAus(v) - 1e-9;
export const gasVol = n => 100 - 21 * (1 - Math.pow(0.4, n));
export function fes(fe, s) { const sNeed = fe * 4 / 7; if (s >= sNeed - 1e-9) return { p: fe + sNeed, fe: 0, s: s - sNeed }; const feUse = s * 7 / 4; return { p: feUse + s, fe: fe - feUse, s: 0 }; }
const fm = x => { const r = Math.round(x * 100) / 100; return N(r, Number.isInteger(r) ? 0 : Number.isInteger(Math.round(r * 100) / 10) ? 1 : 2); };

function makeFlat(init) {
  const st = Object.assign({ mode: 'dreieck', loesch: 'keins', V: 0.5, t: 0, n: 0, gas: 'luft', fe: 7, s: 2, tw: 0, probe: 'keine', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, opts) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.loesch = seg('loesch', ['keins', 'decke', 'wasser', 'holz']);
    ctl.V = sl('V', 0.25, 1, 0.25, v => N(v, 2)); ctl.t = sl('t', 0, 30, 1, v => N(v, 0));
    ctl.n = sl('n', 0, 6, 1, v => N(v, 0)); ctl.gas = seg('gas', ['luft', 'o2', 'n2']);
    ctl.fe = sl('fe', 3.5, 14, 3.5, v => fm(v)); ctl.s = sl('s', 1, 10, 1, v => N(v, 0));
    ctl.tw = sl('tw', 0, 10, 1, v => N(v, 0)); ctl.probe = seg('probe', ['keine', 'glimm', 'knall']);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ dreieck: ['loesch'], kerze: ['V', 't'], luft: ['n'], span: ['gas'], prop: ['fe', 's'], wasser: ['tw', 'probe'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'dreieck') { see('d:' + st.loesch); ro = T({ keins: STR.brennt, decke: STR.wD, wasser: STR.wW, holz: STR.wH }[st.loesch]); }
    else if (M === 'kerze') { see(`k:${st.V}:${st.t}`); ro = T(STR.roK).replace('{v}', N(st.V, 2)).replace('{t}', N(st.t, 0)).replace('{o}', N(o2Share(st.V, st.t), 1)).replace('{f}', T(burns(st.V, st.t) ? STR.fB : STR.fA)); }
    else if (M === 'luft') { see('l:' + st.n); const v = gasVol(st.n); ro = T(STR.roL).replace('{n}', N(st.n, 0)).replace('{v}', N(v, 1)).replace('{d}', N(100 - v, 1)); }
    else if (M === 'span') { see('g:' + st.gas); ro = T(STR.roG).replace('{g}', T(STR.gasO[st.gas])).replace('{r}', T({ luft: STR.rL, o2: STR.rO, n2: STR.rN }[st.gas])); }
    else if (M === 'prop') { see(`p:${st.fe}:${st.s}`); const r = fes(st.fe, st.s);
      const rest = r.fe > 1e-6 ? T(STR.restFe).replace('{x}', fm(r.fe)) : r.s > 1e-6 ? T(STR.restS).replace('{x}', fm(r.s)) : T(STR.rest0);
      ro = T(STR.roP).replace('{fe}', fm(st.fe)).replace('{s}', N(st.s, 0)).replace('{p}', fm(r.p)).replace('{r}', rest); }
    else { see(`w:${st.tw}:${st.probe}`); const on = st.tw > 0, p = on && st.probe === 'glimm' ? T(STR.pG) : on && st.probe === 'knall' ? T(STR.pK) : '';
      ro = T(STR.roW).replace('{t}', N(st.tw, 0)).replace('{h}', N(4 * st.tw, 0)).replace('{o}', N(2 * st.tw, 0)).replace('{p}', p); }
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
    const axes = (x0, y0, x1, y1) => { line(x0, y0, x1, y0, 'stroke:var(--muted);stroke-width:0.6'); line(x0, y0, x0, y1, 'stroke:var(--muted);stroke-width:0.6'); };
    if (M === 'dreieck') {
      title('tD'); const A = [170, 30], B = [95, 150], C = [245, 150], off = { decke: 'sO', wasser: 'sZ', holz: 'sB' }[st.loesch];
      const side = (P, Q, k, lx, ly, anchor) => { const gone = !st.hide && off === k; line(P[0], P[1], Q[0], Q[1], `stroke:${gone ? '#c0392b' : '#e67e22'};stroke-width:${gone ? 2 : 5};${gone ? 'stroke-dasharray:4 4' : ''}`); tx(lx, ly, T(STR[k]), 8.5, anchor, gone ? '#c0392b' : 'var(--text)', 600); };
      side(B, C, 'sB', 170, 164, 'middle'); side(A, B, 'sO', 120, 85, 'end'); side(A, C, 'sZ', 220, 85, 'start');
      if (!st.hide && !off) tx(170, 118, '🔥', 22);
    } else if (M === 'kerze') {
      title('tK'); const X = t => 40 + t * 9, Y = o => 150 - (o - 15) * 18; axes(40, 150, 315, 28);
      [0, 10, 20, 30].forEach(t => tx(X(t), 160, N(t, 0) + ' s', 7)); [16, 18, 20].forEach(o => tx(36, Y(o) + 3, N(o, 0) + ' %', 7, 'end'));
      line(40, Y(16), 315, Y(16), 'stroke:#c0392b;stroke-width:0.8;stroke-dasharray:4 3'); tx(312, Y(16) - 4, T(STR.gr), 7, 'end', '#c0392b');
      if (!st.hide) { const ta = Math.min(30, tAus(st.V)); s.el('path', { d: `M${X(0)},${Y(21)}L${X(ta)},${Y(o2Share(st.V, ta))}` + (ta < 30 ? `L${X(30)},${Y(16)}` : ''), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
        s.el('circle', { cx: X(st.t), cy: Y(o2Share(st.V, st.t)), r: 3.5, style: 'fill:#c0392b' }); }
    } else if (M === 'luft') {
      title('tL'); const X = n => 50 + n * 40, Y = v => 150 - (v - 70) * 3.6; axes(40, 150, 315, 28);
      for (let n = 0; n <= 6; n++) tx(X(n), 160, N(n, 0), 7); [70, 80, 90, 100].forEach(v => tx(36, Y(v) + 3, N(v, 0) + ' mL', 7, 'end'));
      if (!st.hide) for (let n = 0; n <= st.n; n++) { const v = gasVol(n); rect(X(n) - 10, Y(v), 20, 150 - Y(v), `fill:${n === st.n ? '#2f6fae' : '#9fb8d6'}`); }
    } else if (M === 'span') {
      title('tG'); const parts = [[0.78, '#2f6fae', 'n2'], [0.21, '#c0392b', 'o2'], [0.01, '#888', 'ar']]; let a0 = -Math.PI / 2; const cx = 100, cy = 90, R = 55;
      parts.forEach(([f, c, k], i) => { const a1 = a0 + f * 2 * Math.PI, big = f > 0.5 ? 1 : 0; s.el('path', { d: `M${cx},${cy}L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)}A${R},${R} 0 ${big} 1 ${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)}Z`, style: `fill:${c}` });
        rect(190, 55 + i * 25, 10, 10, `fill:${c}`); tx(206, 64 + i * 25, T(STR[k]), 8, 'start', 'var(--text)'); a0 = a1; });
    } else if (M === 'prop') {
      title('tP'); const r = fes(st.fe, st.s), Y = m => 150 - m * 4.5, bar = (x, m, c) => rect(x, Y(m), 30, 150 - Y(m), `fill:${c}`); axes(30, 150, 320, 30);
      [0, 10, 20].forEach(m => tx(26, Y(m) + 3, N(m, 0) + ' g', 7, 'end'));
      bar(50, st.fe, '#7f8c8d'); rect(50, Y(st.fe + st.s), 30, st.s * 4.5, 'fill:#e6c229'); tx(65, 162, T(STR.vor), 8);
      if (!st.hide) { bar(150, r.p, '#333'); let top = r.p; if (r.fe > 1e-6) { rect(150, Y(top + r.fe), 30, r.fe * 4.5, 'fill:#7f8c8d'); top += r.fe; } if (r.s > 1e-6) { rect(150, Y(top + r.s), 30, r.s * 4.5, 'fill:#e6c229'); top += r.s; } }
      tx(165, 162, T(STR.nach), 8);
      [['#7f8c8d', 'Fe'], ['#e6c229', 'S'], ['#333', 'FeS']].forEach(([c, k], i) => { rect(225, 50 + i * 20, 10, 10, `fill:${c}`); tx(240, 59 + i * 20, T(STR[k]), 8, 'start', 'var(--text)'); });
    } else {
      title('tW'); const Y = v => 150 - v * 2.6; axes(60, 150, 300, 30); [0, 20, 40].forEach(v => tx(56, Y(v) + 3, N(v, 0) + ' mL', 7, 'end'));
      if (!st.hide) { rect(100, Y(4 * st.tw), 40, 4 * st.tw * 2.6, 'fill:#9fb8d6'); rect(200, Y(2 * st.tw), 40, 2 * st.tw * 2.6, 'fill:#f0a8a0'); }
      tx(120, 162, T(STR.minus) + ' (−)', 8); tx(220, 162, T(STR.plus) + ' (+)', 8);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'loesch', 'V', 't', 'n', 'gas', 'fe', 's', 'tw', 'probe'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { dreieck: [V(0.35, 0.55, 0.95), V(0, 0.12, 0)], kerze: [V(0.3, 0.45, 0.95), V(0, 0.16, 0)], luft: [V(0, 0.32, 0.72), V(0, 0.1, 0)], span: [V(0.1, 0.5, 1.1), V(0, 0.18, 0)], prop: [V(0, 0.6, 1.0), V(0, 0.05, 0)], wasser: [V(0.15, 0.42, 1.55), V(0, 0.36, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.dreieck[0], target: CAM.dreieck[1], fov: 38, minDistance: 0.4, maxDistance: 8, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const glassM = () => new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const rng = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const flames = []; let bubbles = [], clock = 0;
  const flame = (x, y, z, h, parent = dyn) => { const g = new THREE.Group(); g.position.set(x, y, z);
    const outer = new THREE.Mesh(new THREE.ConeGeometry(h * 0.28, h, 16), new THREE.MeshBasicMaterial({ color: 0xff8a1c, transparent: true, opacity: 0.85, depthWrite: false })); outer.position.y = h / 2;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(h * 0.14, h * 0.55, 12), new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.95, depthWrite: false })); inner.position.y = h * 0.3;
    g.add(outer, inner); parent.add(g); flames.push(g); return g; };
  bench.onFrame(dt => { clock += dt || 0.016; flames.forEach((f, i) => { const k = 1 + 0.08 * Math.sin(clock * 13 + i * 2.1) + 0.05 * Math.sin(clock * 7.3 + i); f.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); });
    bubbles.forEach(b => { b.position.y += (dt || 0.016) * 0.12; if (b.position.y > b.userData.top) b.position.y = b.userData.y0; }); });
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.loesch, st.V, st.t, st.n, st.gas, st.fe, st.s, st.tw, st.probe, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); flames.length = 0; bubbles = []; lb.forEach(l => l.show(false));
    if (M === 'dreieck') {
      const bowl = add(new THREE.CylinderGeometry(0.28, 0.2, 0.1, 40, 1, true), mat(0x3a3a3a, { metalness: 0.6, side: THREE.DoubleSide }), 0, 0.05, 0);
      add(new THREE.CylinderGeometry(0.2, 0.2, 0.01, 40), mat(0x2a2a2a), 0, 0.005, 0); add(new THREE.CylinderGeometry(0.03, 0.05, 0.05, 12), mat(0x2a2a2a), 0, -0.02, 0);
      const holz = st.loesch === 'holz' && !st.hide, logX = holz ? 0.55 : 0;
      for (let i = 0; i < 4; i++) { const lg = add(new THREE.CylinderGeometry(0.034, 0.038, 0.34, 12), mat(st.loesch === 'wasser' && !st.hide ? 0x3b2a1e : 0x6b4a2e), logX, 0.08 + (i > 1 ? 0.04 : 0), 0); lg.rotation.set(Math.PI / 2, 0, i * Math.PI / 4 + 0.3); }
      const on = st.loesch === 'keins' || st.hide;
      if (on) { const R = rng(3); for (let i = 0; i < 6; i++) flame((R() - 0.5) * 0.14, 0.11, (R() - 0.5) * 0.14, 0.12 + R() * 0.1); { const pl = new THREE.PointLight(0xff9a40, 1.2, 1.5); pl.position.set(0, 0.25, 0); dyn.add(pl); } }
      if (!st.hide && st.loesch === 'decke') { const d = add(new THREE.SphereGeometry(0.32, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xb03a2e, { roughness: 0.9, side: THREE.DoubleSide }), 0, 0.06, 0); d.scale.y = 0.55; }
      if (!st.hide && st.loesch === 'wasser') { const R = rng(9); for (let i = 0; i < 30; i++) add(new THREE.SphereGeometry(0.008, 8, 6), mat(0x5dade2), (R() - 0.5) * 0.3, 0.15 + R() * 0.3, (R() - 0.5) * 0.3); }
      if (!st.hide && st.loesch !== 'keins') label(0, V(0, 0.45, 0), T(STR.loeschO[st.loesch]));
    } else if (M === 'kerze') {
      add(new THREE.CylinderGeometry(0.16, 0.16, 0.01, 40), mat(0xd8d2c4), 0, 0.005, 0);
      add(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 20), mat(0xf4efe3), 0, 0.08, 0); add(new THREE.CylinderGeometry(0.002, 0.002, 0.015, 6), mat(0x222222), 0, 0.157, 0);
      const k = Math.cbrt(st.V / 0.5), on = st.hide ? true : burns(st.V, st.t);
      const g = add(new THREE.CylinderGeometry(0.075 * k, 0.075 * k, 0.2 * k + 0.05, 40, 1, true), glassM(), 0, (0.2 * k + 0.05) / 2 + 0.01, 0);
      add(new THREE.CircleGeometry(0.075 * k, 40), glassM(), 0, 0.2 * k + 0.06, 0).rotation.x = Math.PI / 2;
      if (on) { const f = st.hide ? 1 : Math.max(0.25, (o2Share(st.V, st.t) - 16) / 5); flame(0, 0.162, 0, 0.05 * (0.5 + 0.5 * f)); }
      else { const R = rng(4); for (let i = 0; i < 8; i++) add(new THREE.SphereGeometry(0.006, 8, 6), new THREE.MeshBasicMaterial({ color: 0xcccccc, transparent: true, opacity: 0.4 }), (R() - 0.5) * 0.03, 0.18 + i * 0.012, (R() - 0.5) * 0.03); }
      label(0, V(0, 0.2 * k + 0.12, 0), N(st.V, 2) + ' L' + (st.hide ? '' : ' · O₂ ' + N(o2Share(st.V, st.t), 1) + ' %'));
    } else if (M === 'luft') {
      const v = st.hide ? 100 : gasVol(st.n), syr = (x, fill) => { const b = add(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 24, 1, true), glassM(), x, 0.1, 0); b.rotation.z = Math.PI / 2;
        const len = 0.27 * fill, gas = add(new THREE.CylinderGeometry(0.028, 0.028, len, 20), new THREE.MeshStandardMaterial({ color: 0xdfe9f5, transparent: true, opacity: 0.45 }), x + Math.sign(x) * (0.15 - len / 2), 0.1, 0); gas.rotation.z = Math.PI / 2;
        const pl = add(new THREE.CylinderGeometry(0.029, 0.029, 0.01, 20), mat(0x555555), x + Math.sign(x) * (0.15 - len), 0.1, 0); pl.rotation.z = Math.PI / 2;
        const rod = add(new THREE.CylinderGeometry(0.005, 0.005, 0.3, 8), mat(0x999999), x + Math.sign(x) * (0.3 - len), 0.1, 0); rod.rotation.z = Math.PI / 2; };
      syr(-0.25, v / 100 * 0.5); syr(0.25, v / 100 * 0.5);
      const tube = add(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 20, 1, true), glassM(), 0, 0.1, 0); tube.rotation.z = Math.PI / 2;
      const dark = st.hide ? 0 : Math.min(1, (100 - v) / 21), cu = new THREE.Color(0xc8742f).lerp(new THREE.Color(0x1a1a1a), dark);
      const R = rng(6); for (let i = 0; i < 40; i++) add(new THREE.SphereGeometry(0.006, 6, 5), mat(i < 28 ? cu : 0xc8742f, { metalness: 0.5 }), -0.08 + R() * 0.16, 0.093 + R() * 0.012, (R() - 0.5) * 0.02);
      add(new THREE.CylinderGeometry(0.03, 0.04, 0.06, 16), mat(0x444444), 0, -0.03, 0); flame(0, 0.0, 0, 0.07);
      label(0, V(0, 0.22, 0), (st.hide ? '' : N(v, 1) + ' mL'));
    } else if (M === 'span') {
      const gasC = { luft: 0xffffff, o2: 0xffe0e0, n2: 0xe0e8ff }[st.gas];
      add(new THREE.CylinderGeometry(0.08, 0.08, 0.3, 40, 1, true), glassM(), 0, 0.15, 0); add(new THREE.CylinderGeometry(0.078, 0.078, 0.28, 30), new THREE.MeshStandardMaterial({ color: gasC, transparent: true, opacity: 0.12, depthWrite: false }), 0, 0.14, 0);
      add(new THREE.CylinderGeometry(0.08, 0.08, 0.01, 30), glassM(), 0, 0.005, 0);
      const sp = add(new THREE.CylinderGeometry(0.004, 0.004, 0.4, 8), mat(0xc8a165), 0.06, 0.32, 0); sp.rotation.z = 0.35;
      const tip = V(0.06 - Math.sin(0.35) * 0.2, 0.32 - Math.cos(0.35) * 0.2, 0);
      if (!st.hide) { if (st.gas === 'o2') { flame(tip.x, tip.y - 0.01, 0, 0.07); const pl = new THREE.PointLight(0xffc070, 0.8, 1); pl.position.set(tip.x, tip.y + 0.05, 0); dyn.add(pl); }
        else add(new THREE.SphereGeometry(0.006, 10, 8), new THREE.MeshBasicMaterial({ color: st.gas === 'luft' ? 0xff4a1a : 0x222222 }), tip.x, tip.y, 0); }
      label(0, V(0, 0.36, 0), T(STR.gasO[st.gas]));
    } else if (M === 'prop') {
      add(new THREE.BoxGeometry(0.9, 0.02, 0.4), mat(0xe8e2d6), 0, -0.006, 0);
      const heap = (x, m, color, txt, i) => { if (m < 1e-6) return; const r = 0.05 * Math.cbrt(m), h = r * 0.8; add(new THREE.ConeGeometry(r, h, 24), mat(color, { roughness: 0.9 }), x, h / 2, 0); label(i, V(x, h + 0.02, 0), txt + ' ' + fm(m) + ' g'); };
      heap(-0.3, st.fe, 0x7f8c8d, T(STR.Fe), 0); heap(-0.12, st.s, 0xe6c229, T(STR.S), 1);
      add(new THREE.ConeGeometry(0.015, 0.05, 12), mat(0x999999), 0.03, 0.025, 0).rotation.z = -Math.PI / 2;
      if (!st.hide) { const r = fes(st.fe, st.s); const lump = 0.05 * Math.cbrt(r.p); add(new THREE.DodecahedronGeometry(lump), mat(0x2b2b2b, { metalness: 0.3 }), 0.2, lump * 0.8, 0).scale.y = 0.7; label(2, V(0.2, lump * 1.5 + 0.02, 0), T(STR.FeS) + ' ' + fm(r.p) + ' g');
        if (r.fe > 1e-6) heap(0.4, r.fe, 0x7f8c8d, T(STR.Fe), 3); if (r.s > 1e-6) heap(0.4, r.s, 0xe6c229, T(STR.S), 3); }
    } else {
      const xs = [-0.12, 0, 0.12], H = 0.55;
      xs.forEach((x, i) => add(new THREE.CylinderGeometry(i === 1 ? 0.025 : 0.02, i === 1 ? 0.025 : 0.02, i === 1 ? H + 0.1 : H, 24, 1, true), glassM(), x, (i === 1 ? H + 0.1 : H) / 2 + 0.05, 0));
      add(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 16), new THREE.MeshStandardMaterial({ color: 0x9cc7ea, transparent: true, opacity: 0.5 }), 0, 0.06, 0).rotation.z = Math.PI / 2;
      add(new THREE.SphereGeometry(0.05, 24, 16), glassM(), 0, H + 0.17, 0);
      const vh = st.hide ? 0 : 4 * st.tw, vo = st.hide ? 0 : 2 * st.tw, sc = 0.0105;
      [[xs[0], vh, 0xffffff, 0x666666], [xs[2], vo, 0xffffff, 0x8a6d3b]].forEach(([x, v, gc, ec]) => {
        add(new THREE.CylinderGeometry(0.019, 0.019, H - 0.02 - v * sc, 20), new THREE.MeshStandardMaterial({ color: 0x3f86d0, transparent: true, opacity: 0.6 }), x, 0.06 + (H - 0.02 - v * sc) / 2, 0);
        if (v > 0) add(new THREE.CylinderGeometry(0.019, 0.019, v * sc, 20), new THREE.MeshStandardMaterial({ color: gc, transparent: true, opacity: 0.95, emissive: gc, emissiveIntensity: 0.25 }), x, 0.04 + H - v * sc / 2, 0);
        add(new THREE.CylinderGeometry(0.004, 0.004, 0.1, 8), mat(ec, { metalness: 0.7 }), x, 0.11, 0);
        add(new THREE.CylinderGeometry(0.008, 0.008, 0.03, 10), mat(0x888888), x, H + 0.065, 0);
        if (st.tw > 0 && !st.hide) for (let i = 0; i < 6; i++) { const b = add(new THREE.SphereGeometry(0.003, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }), x + (i % 2 ? 0.004 : -0.004), 0.17 + i * 0.05, 0); b.userData = { y0: 0.17, top: 0.04 + H - v * sc }; bubbles.push(b); } });
      label(0, V(xs[0], H + 0.12, 0), '−' + (st.hide ? '' : ' ' + N(vh, 0) + ' mL')); label(1, V(xs[2], H + 0.12, 0), '+' + (st.hide ? '' : ' ' + N(vo, 0) + ' mL'));
      if (!st.hide && st.tw > 0 && st.probe === 'glimm') flame(xs[2], H + 0.1, 0, 0.05);
      if (!st.hide && st.tw > 0 && st.probe === 'knall') { flame(xs[0], H + 0.1, 0, 0.04); label(2, V(xs[0] - 0.1, H + 0.2, 0), T(L3('„plopp!“', '“噗！”', '“pop!”'))); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.feuer3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
