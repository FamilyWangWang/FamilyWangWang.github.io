/* Chemie Kl. 9–10 – Alkalimetalle, Halogene, Reduktion/Hochofen, molares Volumen (ES module).
   mode 'alkali': metall li/na/k dropped into water, ind = phenolphthalein added. Vigour (relative gas evolution) Li 1, Na 5, K 25;
       Li fizzes calmly, Na melts to a ball and skates, K ignites (lilac flame). 2 M + 2 H₂O → 2 MOH + H₂; ind → pink.
       Data: m.p. Li 181, Na 98, K 64 °C; density 0.53 / 0.97 / 0.86 g/cm³.
   mode 'halogen': halogen water x ∈ cl/br/i added to salz ∈ wasser/kcl/kbr/ki, heptane layer on top shows the free halogen
       (Cl₂ pale yellow-green, Br₂ orange-brown, I₂ violet). Reaction iff x is more reactive than the halide (Cl > Br > I).
   mode 'reduktion': oxid ∈ cuo/fe2o3/al2o3 heated with mittel ∈ fe/c/al. Oxygen affinity Al > C > Fe > Cu; reacts iff the
       reducing agent has the higher affinity than the oxide's element (same element: no reaction).
   mode 'hochofen': blast furnace, zone 1 (top, about 200–400 °C) … 4 (bottom, about 1500 °C).
   mode 'volumen': gas ∈ h2/he/n2/o2/co2, n = 0.5 … 2 mol (0.5), T = 0 … 100 °C (10), p = 1013 hPa. V = n · 22.4 L · (273 + T)/273.
   apply(cfg) keys: mode, metall, ind, x, salz, oxid, mittel, zone, gas, n, T, hide, reset, locked
   seen: 'a:<metall>:<ind 0/1>' · 'h:<x>:<salz>' · 'r:<oxid>:<mittel>' · 'o:<zone>' · 'v:<gas>:<n>:<T>'
   Registers window.Sims.elemente3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  metall: L3('Metall', '金属', 'Metal'), metO: { li: L3('Lithium', '锂', 'lithium'), na: L3('Natrium', '钠', 'sodium'), k: L3('Kalium', '钾', 'potassium') },
  ind: L3('Phenolphthalein zugeben', '加入酚酞', 'add phenolphthalein'),
  x: L3('Halogenwasser', '卤素水', 'Halogen water'), xO: { cl: L3('Chlorwasser', '氯水', 'chlorine water'), br: L3('Bromwasser', '溴水', 'bromine water'), i: L3('Iodlösung', '碘水', 'iodine solution') },
  salz: L3('im Reagenzglas', '试管中', 'In the test tube'), salzO: { wasser: L3('Wasser', '水', 'water'), kcl: L3('KCl-Lösung', 'KCl 溶液', 'KCl solution'), kbr: L3('KBr-Lösung', 'KBr 溶液', 'KBr solution'), ki: L3('KI-Lösung', 'KI 溶液', 'KI solution') },
  oxid: L3('Metalloxid', '金属氧化物', 'Metal oxide'), mittel: L3('erhitzt mit', '与之共热的物质', 'heated with'), mitO: { fe: L3('Eisen', '铁', 'iron'), c: L3('Kohlenstoff', '碳', 'carbon'), al: L3('Aluminium', '铝', 'aluminium') },
  zone: L3('Zone im Hochofen (1 = oben)', '高炉中的区域（1 = 顶部）', 'Zone in the blast furnace (1 = top)'),
  gas: L3('Gas', '气体', 'Gas'), n: L3('Stoffmenge n (mol)', '物质的量 n（mol）', 'Amount n (mol)'), T: L3('Temperatur (°C)', '温度（°C）', 'Temperature (°C)'),
  alk: { li: L3('Lithium schwimmt und sprudelt ruhig, Gasbläschen steigen auf.', '锂浮在水面上，平稳地冒出气泡。', 'Lithium floats and fizzes calmly; gas bubbles rise.'),
    na: L3('Natrium schmilzt zu einer silbrigen Kugel und flitzt zischend über das Wasser.', '钠熔成一个银白色小球，嘶嘶作响地在水面上快速游动。', 'Sodium melts into a silvery ball and whizzes hissing across the water.'),
    k: L3('Kalium reagiert heftig: Das entstehende Gas entzündet sich mit violetter Flamme.', '钾反应剧烈：生成的气体燃烧起来，火焰呈紫色。', 'Potassium reacts violently: the gas produced ignites with a violet flame.') },
  pink: L3(' Das Wasser färbt sich pink – es ist eine Lauge entstanden.', ' 水变成粉红色——生成了碱溶液。', ' The water turns pink – an alkaline solution has formed.'),
  hal: { nix: L3('Keine Reaktion: In der Heptanschicht bleibt die Farbe von {h}.', '不反应：庚烷层中仍是{h}的颜色。', 'No reaction: the heptane layer keeps the colour of {h}.'),
    ja: L3('Reaktion: {x} verdrängt {p}. Die Heptanschicht färbt sich {f}.', '反应：{x}置换出{p}。庚烷层变成{f}。', 'Reaction: {x} displaces {p}. The heptane layer turns {f}.'),
    rein: L3('{h} in Wasser, darüber Heptan: Die Heptanschicht ist {f}.', '{h}加入水中，上面是庚烷：庚烷层呈{f}。', '{h} in water with heptane on top: the heptane layer is {f}.') },
  hN: { cl: L3('Chlor', '氯', 'chlorine'), br: L3('Brom', '溴', 'bromine'), i: L3('Iod', '碘', 'iodine') },
  farbe: { cl: L3('blass gelbgrün', '浅黄绿色', 'pale yellow-green'), br: L3('orangebraun', '橙棕色', 'orange-brown'), i: L3('violett', '紫色', 'violet') },
  red: { nix: L3('Keine Reaktion – {m} kann dem Oxid den Sauerstoff nicht entreißen.', '不反应——{m}夺不走氧化物中的氧。', 'No reaction – {m} cannot take the oxygen away from the oxide.'), ja: L3('Reaktion: {eq}', '反应：{eq}', 'Reaction: {eq}') },
  ofen: [L3('Zone 1, oben (etwa 200–400 °C): Erz, Koks und Kalk werden eingefüllt und getrocknet.', '区域 1，顶部（约 200–400 °C）：装入铁矿石、焦炭和石灰石并烘干。', 'Zone 1, top (about 200–400 °C): ore, coke and limestone are filled in and dried.'),
    L3('Zone 2 (etwa 700–1000 °C): Kohlenstoffmonooxid reduziert das Erz: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂.', '区域 2（约 700–1000 °C）：一氧化碳还原铁矿石：Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂。', 'Zone 2 (about 700–1000 °C): carbon monoxide reduces the ore: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂.'),
    L3('Zone 3 (etwa 1000–1600 °C): Heiße Luft wird eingeblasen. Koks verbrennt: C + O₂ → CO₂, dann CO₂ + C → 2 CO.', '区域 3（约 1000–1600 °C）：鼓入热空气。焦炭燃烧：C + O₂ → CO₂，然后 CO₂ + C → 2 CO。', 'Zone 3 (about 1000–1600 °C): hot air is blown in. Coke burns: C + O₂ → CO₂, then CO₂ + C → 2 CO.'),
    L3('Zone 4, unten (etwa 1500 °C): flüssiges Roheisen sammelt sich, darüber schwimmt die Schlacke. Beide werden abgestochen.', '区域 4，底部（约 1500 °C）：液态生铁积聚在这里，炉渣浮在上面。两者分别放出。', 'Zone 4, bottom (about 1500 °C): liquid pig iron collects, with slag floating on top. Both are tapped off.')],
  roV: L3('{n} mol {g} = {m} g · bei {t} °C und 1013 hPa: V = {v} L', '{n} mol {g} = {m} g · {t} °C、1013 hPa 时：V = {v} L', '{n} mol {g} = {m} g · at {t} °C and 1013 hPa: V = {v} L'),
  tA: L3('Schmelztemperatur und Heftigkeit der Reaktion', '熔点与反应的剧烈程度', 'Melting point and vigour of the reaction'), smp: L3('Schmelztemp.', '熔点', 'melting point'), heft: L3('Heftigkeit', '剧烈程度', 'vigour'),
  tH: L3('Welches Halogen verdrängt welches?', '哪种卤素能置换哪种？', 'Which halogen displaces which?'), tR: L3('Sauerstoffaffinität: wer nimmt wem den Sauerstoff weg?', '与氧结合的能力：谁能夺走谁的氧？', 'Affinity for oxygen: who takes oxygen from whom?'),
  tO: L3('Hochofen im Schnitt', '高炉剖面', 'Blast furnace in section'), tV: L3('1 mol verschiedener Gase bei {t} °C', '{t} °C 时 1 mol 不同气体', '1 mol of different gases at {t} °C'), masse: L3('Masse', '质量', 'mass'), vol: L3('Volumen', '体积', 'volume'),
  wind: L3('Heißluft', '热风', 'hot air'), eisen: L3('Roheisen', '生铁', 'pig iron'), schlacke: L3('Schlacke', '炉渣', 'slag'), gicht: L3('Erz, Koks, Kalk', '矿石、焦炭、石灰石', 'ore, coke, limestone'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
export const VIG = { li: 1, na: 5, k: 25 }, MP = { li: 181, na: 98, k: 64 };
const HRANK = { cl: 3, br: 2, i: 1 }, SALT = { kcl: 'cl', kbr: 'br', ki: 'i' };
export function halResult(x, salz) { if (salz === 'wasser') return { react: false, free: x }; const h = SALT[salz]; return HRANK[x] > HRANK[h] ? { react: true, free: h } : { react: false, free: x }; }
const OXEL = { cuo: 'cu', fe2o3: 'fe', al2o3: 'al' }, AFF = { cu: 1, fe: 2, c: 3, al: 4 };
export const reacts = (oxid, mittel) => AFF[mittel] > AFF[OXEL[oxid]];
const EQ = { 'cuo:fe': 'CuO + Fe → Cu + FeO', 'cuo:c': '2 CuO + C → 2 Cu + CO₂', 'cuo:al': '3 CuO + 2 Al → 3 Cu + Al₂O₃', 'fe2o3:c': '2 Fe₂O₃ + 3 C → 4 Fe + 3 CO₂', 'fe2o3:al': 'Fe₂O₃ + 2 Al → 2 Fe + Al₂O₃' };
const OXN = { cuo: 'CuO', fe2o3: 'Fe₂O₃', al2o3: 'Al₂O₃' };
export const MM = { h2: 2, he: 4, n2: 28, o2: 32, co2: 44 };
const GN = { h2: 'H₂', he: 'He', n2: 'N₂', o2: 'O₂', co2: 'CO₂' };
export const vol = (n, t) => n * 22.4 * (273 + t) / 273;

function makeFlat(init) {
  const st = Object.assign({ mode: 'alkali', metall: 'li', ind: false, x: 'cl', salz: 'wasser', oxid: 'cuo', mittel: 'c', zone: 1, gas: 'h2', n: 1, T: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.metall = sg('metall', ['li', 'na', 'k'], o => T(STR.metO[o]));
    ctl.ind = Controls.toggle({ label: () => T(STR.ind), value: st.ind, onChange: guard('ind', v => { st.ind = !!v; }) });
    ctl.x = sg('x', ['cl', 'br', 'i'], o => T(STR.xO[o])); ctl.salz = sg('salz', ['wasser', 'kcl', 'kbr', 'ki'], o => T(STR.salzO[o]));
    ctl.oxid = sg('oxid', ['cuo', 'fe2o3', 'al2o3'], o => OXN[o]); ctl.mittel = sg('mittel', ['fe', 'c', 'al'], o => T(STR.mitO[o]));
    ctl.zone = sl('zone', 1, 4, 1, v => N(v, 0));
    ctl.gas = sg('gas', ['h2', 'he', 'n2', 'o2', 'co2'], o => GN[o]); ctl.n = sl('n', 0.5, 2, 0.5, v => N(v, 1)); ctl.T = sl('T', 0, 100, 10, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ alkali: ['metall', 'ind'], halogen: ['x', 'salz'], reduktion: ['oxid', 'mittel'], hochofen: ['zone'], volumen: ['gas', 'n', 'T'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'alkali') { see(`a:${st.metall}:${st.ind ? 1 : 0}`); ro = T(STR.alk[st.metall]) + (st.ind ? T(STR.pink) : ''); }
    else if (M === 'halogen') { see(`h:${st.x}:${st.salz}`); const r = halResult(st.x, st.salz);
      ro = st.salz === 'wasser' ? T(STR.hal.rein).replace('{h}', T(STR.xO[st.x])).replace('{f}', T(STR.farbe[st.x])) : r.react ? T(STR.hal.ja).replace('{x}', T(STR.hN[st.x])).replace('{p}', T(STR.hN[r.free])).replace('{f}', T(STR.farbe[r.free])) : T(STR.hal.nix).replace('{h}', T(STR.hN[st.x])); }
    else if (M === 'reduktion') { see(`r:${st.oxid}:${st.mittel}`); ro = reacts(st.oxid, st.mittel) ? T(STR.red.ja).replace('{eq}', EQ[`${st.oxid}:${st.mittel}`]) : T(STR.red.nix).replace('{m}', T(STR.mitO[st.mittel])); }
    else if (M === 'hochofen') { see(`o:${st.zone}`); ro = T(STR.ofen[st.zone - 1]); }
    else { see(`v:${st.gas}:${st.n}:${st.T}`); ro = T(STR.roV).replace('{n}', N(st.n, st.n % 1 ? 1 : 0)).replace('{g}', GN[st.gas]).replace('{m}', N(st.n * MM[st.gas], (st.n * MM[st.gas]) % 1 ? 1 : 0)).replace('{t}', N(st.T, 0)).replace('{v}', N(vol(st.n, st.T), 1)); }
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
    const title = t => tx(170, 13, t, 9.5, 'middle', 'var(--muted)', 600);
    if (M === 'alkali') {
      title(T(STR.tA)); const ks = ['li', 'na', 'k'];
      tx(90, 32, T(STR.smp), 8, 'middle', 'var(--text)', 600); tx(250, 32, T(STR.heft), 8, 'middle', 'var(--text)', 600);
      ks.forEach((k, i) => { const y = 50 + i * 36, on = k === st.metall;
        tx(18, y + 11, T(STR.metO[k]), 7.5, 'start', on ? 'var(--text)' : 'var(--muted)', on ? 700 : 500);
        rect(70, y, MP[k] / 181 * 90, 16, `fill:${on ? '#d0632c' : '#c8b9a6'}`); tx(74 + MP[k] / 181 * 90, y + 11, N(MP[k], 0) + ' °C', 7, 'start');
        if (!(st.hide && k === 'k')) { rect(200, y, VIG[k] / 25 * 110, 16, `fill:${on ? '#2f6fae' : '#a9bdd3'}`); }
        else tx(205, y + 12, '?', 10, 'start', 'var(--text)', 700); });
    } else if (M === 'halogen') {
      title(T(STR.tH)); const xs = ['cl', 'br', 'i'], ss = ['kcl', 'kbr', 'ki'];
      ss.forEach((sz, j) => tx(150 + j * 60, 38, T(STR.salzO[sz]), 7.5, 'middle', 'var(--text)', 600));
      xs.forEach((x, i) => { tx(100, 64 + i * 32, T(STR.xO[x]), 7.5, 'end', 'var(--text)', 600);
        ss.forEach((sz, j) => { const seen = !st.hide && st.seen.includes(`h:${x}:${sz}`), r = halResult(x, sz), cur = st.x === x && st.salz === sz;
          rect(128 + j * 60, 48 + i * 32, 44, 24, `fill:${!seen ? 'transparent' : r.react ? '#2f8f5b' : '#9aa5ad'};stroke:${cur ? '#d0632c' : 'var(--muted)'};stroke-width:${cur ? 2 : 0.8};rx:3`);
          if (seen) tx(150 + j * 60, 64 + i * 32, r.react ? '✓' : '–', 11, 'middle', '#fff', 700); }); });
    } else if (M === 'reduktion') {
      title(T(STR.tR)); const lad = [['Al', 4], ['C', 3], ['Fe', 2], ['Cu', 1]];
      lad.forEach(([e, a], i) => { const y = 36 + i * 30; rect(20, y, 50, 22, `fill:${['#9aa5ad', '#444', '#8d6e63', '#c87533'][i]};rx:3`); tx(45, y + 15, e, 9, 'middle', '#fff', 700); });
      tx(80, 40, '▲', 9, 'start', 'var(--text)'); tx(92, 40, T({ de: 'stark', zh: '强', en: 'strong' }), 7.5, 'start'); tx(92, 140, T({ de: 'schwach', zh: '弱', en: 'weak' }), 7.5, 'start');
      const os = ['cuo', 'fe2o3', 'al2o3'], ms = ['fe', 'c', 'al'];
      ms.forEach((mm, j) => tx(190 + j * 50, 38, T(STR.mitO[mm]), 7.5, 'middle', 'var(--text)', 600));
      os.forEach((o, i) => { tx(160, 62 + i * 32, OXN[o], 8, 'end', 'var(--text)', 600);
        ms.forEach((mm, j) => { const seen = !st.hide && st.seen.includes(`r:${o}:${mm}`), ok = reacts(o, mm), cur = st.oxid === o && st.mittel === mm;
          rect(170 + j * 50, 46 + i * 32, 40, 24, `fill:${!seen ? 'transparent' : ok ? '#2f8f5b' : '#9aa5ad'};stroke:${cur ? '#d0632c' : 'var(--muted)'};stroke-width:${cur ? 2 : 0.8};rx:3`);
          if (seen) tx(190 + j * 50, 62 + i * 32, ok ? '✓' : '–', 11, 'middle', '#fff', 700); }); });
    } else if (M === 'hochofen') {
      title(T(STR.tO)); const cols = ['#d9b38c', '#e39a5b', '#e0663a', '#c43c2a'];
      for (let z = 0; z < 4; z++) { const y = 26 + z * 32, w1 = [60, 90, 110, 100][z], w2 = [90, 110, 100, 100][z];
        s.el('path', { d: `M${120 - w1 / 2},${y}L${120 + w1 / 2},${y}L${120 + w2 / 2},${y + 32}L${120 - w2 / 2},${y + 32}Z`, style: `fill:${cols[z]};stroke:${z + 1 === st.zone ? 'var(--text)' : 'none'};stroke-width:2` });
        tx(120, y + 20, N(z + 1, 0), 10, 'middle', '#fff', 700); }
      tx(200, 32, '↓ ' + T(STR.gicht), 7.5, 'start'); tx(200, 118, '← ' + T(STR.wind), 7.5, 'start'); tx(200, 146, T(STR.schlacke) + ' / ' + T(STR.eisen) + ' →', 7.5, 'start');
    } else {
      title(T(STR.tV).replace('{t}', N(st.T, 0))); const gs = ['h2', 'he', 'n2', 'o2', 'co2'], v = vol(1, st.T);
      tx(40, 32, T(STR.masse), 8, 'start', '#d0632c', 600); tx(200, 32, T(STR.vol), 8, 'start', '#2f6fae', 600);
      gs.forEach((g, i) => { const y = 42 + i * 24, on = g === st.gas; tx(30, y + 11, GN[g], 8, 'end', on ? 'var(--text)' : 'var(--muted)', on ? 700 : 500);
        rect(40, y, MM[g] / 44 * 110, 14, `fill:${on ? '#d0632c' : '#e6b89c'}`); tx(44 + MM[g] / 44 * 110, y + 10, N(MM[g], 0) + ' g', 7, 'start');
        if (!st.hide) { rect(200, y, v / 31 * 100, 14, `fill:${on ? '#2f6fae' : '#a9bdd3'}`); tx(204 + v / 31 * 100, y + 10, N(v, 1) + ' L', 7, 'start'); } else tx(205, y + 11, '?', 9, 'start', 'var(--text)', 700); });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'metall', 'ind', 'x', 'salz', 'oxid', 'mittel', 'zone', 'gas', 'n', 'T'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { alkali: [V(0, 0.42, 0.55), V(0, 0.1, 0)], halogen: [V(0.05, 0.3, 0.7), V(0.02, 0.13, 0)], reduktion: [V(0.05, 0.3, 0.45), V(0, 0.13, 0)], hochofen: [V(0.75, 0.62, 1.75), V(0, 0.47, 0)], volumen: [V(0.5, 0.45, 0.9), V(0, 0.15, 0)] };
const HCOL = { cl: 0xd8e88a, br: 0xc8641e, i: 0x8a3fb0 };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.alkali[0], target: CAM.alkali[1], fov: 38, minDistance: 0.3, maxDistance: 8, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const glass = () => new THREE.MeshStandardMaterial({ color: 0xdfeff7, transparent: true, opacity: 0.22, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const liquid = (c, op = 0.55) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: op, roughness: 0.2, depthWrite: false });
  const lb = Array.from({ length: 6 }, () => bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  let mode0 = '', k0 = '', flames = [], t = 0;
  bench.onFrame(dt => { t += dt; flames.forEach((f, i) => { f.scale.y = 1 + 0.25 * Math.sin(t * 13 + i * 2); f.scale.x = 1 + 0.12 * Math.sin(t * 17 + i); }); });
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.metall, st.ind, st.x, st.salz, st.oxid, st.mittel, st.zone, st.gas, st.n, st.T, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); flames = [];
    if (M === 'alkali') {
      add(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 48, 1, true), glass(), 0, 0.08, 0); add(new THREE.CylinderGeometry(0.2, 0.2, 0.004, 48), glass(), 0, 0.002, 0);
      const hid = st.hide, pink = st.ind && !hid;
      add(new THREE.CylinderGeometry(0.195, 0.195, 0.12, 48), liquid(pink ? 0xd8509a : 0x4f8fc4, pink ? 0.7 : 0.6), 0, 0.064, 0);
      const pos = { li: [-0.05, 0], na: [0.04, 0.05], k: [0.02, -0.02] }[st.metall], y = 0.128;
      const m = st.metall === 'li' ? add(new THREE.BoxGeometry(0.04, 0.02, 0.04), mat(0xb9bcc0, { metalness: 0.8, roughness: 0.3 }), pos[0], y, pos[1]) : add(new THREE.SphereGeometry(st.metall === 'na' ? 0.022 : 0.02, 18, 12), mat(0xd9dcde, { metalness: 0.9, roughness: 0.2 }), pos[0], y + 0.004, pos[1]);
      if (!hid) { const nb = { li: 6, na: 14, k: 22 }[st.metall];
        for (let i = 0; i < nb; i++) { const a = i * 2.4, r = 0.02 + (i % 5) * 0.008; add(new THREE.SphereGeometry(0.004 + (i % 3) * 0.002, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }), pos[0] + Math.cos(a) * r, y + 0.006 + (i % 4) * 0.012, pos[1] + Math.sin(a) * r); }
        if (st.metall === 'na') for (let i = 0; i < 5; i++) add(new THREE.SphereGeometry(0.004, 8, 6), mat(0xdddddd), pos[0] - 0.02 - i * 0.012, y, pos[1] - 0.012 - i * 0.008);
        if (st.metall === 'k') { [[0.022, 0.09, 0xb070ff, 0.75], [0.012, 0.06, 0xe8d0ff, 0.9]].forEach(([r, h, c, o]) => { const f = add(new THREE.ConeGeometry(r, h, 16), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }), pos[0], y + h / 2 + 0.01, pos[1]); flames.push(f); });
          const pl = new THREE.PointLight(0xb070ff, 0.8, 0.8); pl.position.set(pos[0], y + 0.06, pos[1]); dyn.add(pl); } }
      label(0, V(pos[0], y + 0.12, pos[1]), T(STR.metO[st.metall]));
    } else if (M === 'halogen') {
      const amp = (x, k, state) => { add(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 24), glass(), x, 0.1, -0.18); add(new THREE.ConeGeometry(0.03, 0.04, 24), glass(), x, 0.2, -0.18);
        if (state === 'gas') add(new THREE.CylinderGeometry(0.028, 0.028, 0.155, 24), liquid(HCOL.cl, 0.35), x, 0.1, -0.18);
        if (state === 'liq') { add(new THREE.CylinderGeometry(0.028, 0.028, 0.05, 24), liquid(0x6b1d0c, 0.9), x, 0.045, -0.18); add(new THREE.CylinderGeometry(0.028, 0.028, 0.1, 24), liquid(0xb5551c, 0.3), x, 0.12, -0.18); }
        if (state === 'sol') { for (let i = 0; i < 7; i++) add(new THREE.OctahedronGeometry(0.009), mat(0x3a3440, { metalness: 0.6, roughness: 0.25 }), x - 0.015 + (i % 3) * 0.015, 0.03 + Math.floor(i / 3) * 0.01, -0.18 + ((i * 7) % 3 - 1) * 0.01);
          add(new THREE.CylinderGeometry(0.028, 0.028, 0.12, 24), liquid(0x9a55c8, 0.22), x, 0.11, -0.18); }
        label(k, V(x, 0.25, -0.18), ({ cl: 'Cl₂', br: 'Br₂', i: 'I₂' })[['cl', 'br', 'i'][k - 1]]); };
      amp(-0.2, 1, 'gas'); amp(-0.12, 2, 'liq'); amp(-0.04, 3, 'sol');
      add(new THREE.CylinderGeometry(0.05, 0.06, 0.01, 32), mat(0x8a6a3a), 0.15, 0.005, 0.05); add(new THREE.TorusGeometry(0.034, 0.004, 8, 24), mat(0x8a6a3a), 0.15, 0.2, 0.05).rotation.x = Math.PI / 2;
      add(new THREE.CylinderGeometry(0.03, 0.03, 0.24, 24, 1, true), glass(), 0.15, 0.14, 0.05); add(new THREE.SphereGeometry(0.03, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass(), 0.15, 0.02, 0.05);
      add(new THREE.CylinderGeometry(0.028, 0.028, 0.1, 24), liquid(0xeef3f2, 0.35), 0.15, 0.06, 0.05);
      const r = halResult(st.x, st.salz); add(new THREE.CylinderGeometry(0.028, 0.028, 0.04, 24), liquid(st.hide ? 0xd0d0d0 : HCOL[r.free], st.hide ? 0.3 : 0.85), 0.15, 0.13, 0.05);
      label(0, V(0.15, 0.3, 0.05), T(STR.xO[st.x]) + ' + ' + T(STR.salzO[st.salz]));
      label(4, V(0.24, 0.13, 0.05), T({ de: 'Heptan', zh: '庚烷', en: 'heptane' }));
    } else if (M === 'reduktion') {
      const ok = reacts(st.oxid, st.mittel) && !st.hide;
      [-0.08, 0.08].forEach(x => [-0.06, 0.06].forEach(z => add(new THREE.CylinderGeometry(0.004, 0.004, 0.12, 8), mat(0x555555, { metalness: 0.6 }), x, 0.06, z)));
      add(new THREE.TorusGeometry(0.06, 0.004, 8, 32), mat(0x555555, { metalness: 0.6 }), 0, 0.12, 0).rotation.x = Math.PI / 2;
      add(new THREE.CylinderGeometry(0.05, 0.035, 0.06, 32, 1, true), mat(0xe8e2d6, { side: THREE.DoubleSide }), 0, 0.15, 0); add(new THREE.CylinderGeometry(0.035, 0.035, 0.004, 32), mat(0xe8e2d6), 0, 0.122, 0);
      const oc = { cuo: 0x1d1d1d, fe2o3: 0x8b3a20, al2o3: 0xf2f2f2 }[st.oxid], mc = { fe: 0x7d7d7d, c: 0x111111, al: 0xc9ccd0 }[st.mittel];
      if (!ok) { for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 0.006 + (i % 6) * 0.006; add(new THREE.SphereGeometry(0.006, 6, 4), mat(i % 2 ? oc : mc, { roughness: 0.9 }), Math.cos(a) * r, 0.13 + (i % 3) * 0.005, Math.sin(a) * r); } }
      else { add(new THREE.SphereGeometry(0.03, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffb347 }), 0, 0.145, 0); add(new THREE.SphereGeometry(0.05, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0.35, depthWrite: false }), 0, 0.16, 0);
        const pl = new THREE.PointLight(0xffa040, 1.2, 1.2); pl.position.set(0, 0.22, 0); dyn.add(pl);
        for (let i = 0; i < 14; i++) { const a = i * 0.45, h = 0.05 + (i % 4) * 0.03; add(new THREE.SphereGeometry(0.003, 6, 4), new THREE.MeshBasicMaterial({ color: 0xfff0a0 }), Math.cos(a) * h * 0.7, 0.17 + h, Math.sin(a) * h * 0.7); } }
      label(0, V(0, 0.26, 0), OXN[st.oxid] + ' + ' + T(STR.mitO[st.mittel]));
    } else if (M === 'hochofen') {
      const cols = [0xd9b38c, 0xe39a5b, 0xe0663a, 0xc43c2a], rad = [[0.1, 0.14], [0.14, 0.17], [0.17, 0.15], [0.15, 0.15]];
      for (let z = 0; z < 4; z++) { const h = 0.2, y = 0.9 - (z + 0.5) * h, on = z + 1 === st.zone;
        add(new THREE.CylinderGeometry(rad[z][0], rad[z][1], h, 40, 1, false, Math.PI / 2, Math.PI * 1.5), mat(cols[z], { side: THREE.DoubleSide, emissive: on ? 0x552200 : 0x000000, transparent: !on, opacity: on ? 1 : 0.55 }), 0, y, 0);
        label(z, V(0.22, y, 0.05), N(z + 1, 0)); }
      add(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 40, 1, false, Math.PI / 2, Math.PI * 1.5), mat(0x8a8a8a, { metalness: 0.7 }), 0, 0.035, 0);
      add(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 40, 1, false, Math.PI / 2, Math.PI * 1.5), mat(0xb8a28a), 0, 0.075, 0);
      [0, Math.PI / 2, Math.PI].forEach(a => { const p = add(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 10), mat(0x666666, { metalness: 0.6 }), Math.cos(a) * 0.22, 0.22, Math.sin(a) * 0.22); p.rotation.z = Math.PI / 2; p.rotation.y = -a; });
      label(4, V(0, 0.98, 0), T(STR.gicht)); label(5, V(0.3, 0.035, 0.1), T(STR.eisen));
    } else {
      const v = vol(st.n, st.T), e = Math.cbrt(v) * 0.1;
      if (!st.hide) { const box = add(new THREE.BoxGeometry(e, e, e), new THREE.MeshStandardMaterial({ color: { h2: 0x7fb2ff, he: 0xffc94d, n2: 0x7fc98a, o2: 0x5f9fe8, co2: 0x9a9a9a }[st.gas], transparent: true, opacity: 0.5, depthWrite: false }), 0, e / 2 + 0.002, 0);
        box.add(new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: 0x2f6fae }))); }
      const e0 = Math.cbrt(22.4) * 0.1, ref = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(e0, e0, e0)), new THREE.LineBasicMaterial({ color: 0x999999, transparent: true, opacity: 0.6 })); ref.position.set(-0.45, e0 / 2 + 0.002, 0); dyn.add(ref);
      label(1, V(-0.45, e0 + 0.03, 0), N(22.4, 1) + ' L');
      label(0, V(0, (st.hide ? e0 : e) + 0.04, 0), GN[st.gas] + ', ' + N(st.n, st.n % 1 ? 1 : 0) + ' mol: ' + (st.hide ? '? L' : N(v, 1) + ' L'));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.elemente3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
