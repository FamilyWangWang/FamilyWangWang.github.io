/* Experiments for years 7/8 – lessons T-B09, R-B11, R-B12, R-B13, built on mathe/idee/sims/kit3d.js (ES module).
   init.mode:
   'kristall' T-B09 alum in 100 mL water: keys m 10…60 g (10), temp 20…60 °C (10), kuehl 'aus'|'schnell'|'langsam', keim (seed crystal on a thread);
              seen 'l:<m>:<temp>:<0|1 all dissolved>' 'k:<kuehl>:<keim 0|1>'
   'rost'     R-B11 iron nails: keys reihe 'A' (dry air | boiled water + oil | water + air | salt water + air) | 'B' (all in salt water: bare | painted | painted, scratched | zinc-coated, scratched), tag 0…14; seen 'r:<reihe>:<tag>'
   'temp'     R-B12 warm or cold: keys st 'cacl'|'kalk'|'harn'|'brause', m 5|10|20 g in 100 mL, mix; seen 'm:<st>:<m>'
   'feuer'    R-B13 putting out fires: keys brand 'holz'|'fett'|'strom', mittel 'wasser'|'deckel'|'co2', los; seen 'f:<brand>:<mittel>'
   Registers window.Sims.versuch8_3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const beaker = (k, x, z, r, h) => { const g = k.add(new THREE.CylinderGeometry(r, r, h, 40, 1, true), k.glass(0xdcecf2, 0.28), x, h / 2 + 0.012, z); k.cyl(r, 0.012, k.glass(0xdcecf2, 0.5), x, 0.008, z, 40); const t = k.add(new THREE.TorusGeometry(r, 0.005, 8, 40), k.glass(0xf2f8fa, 0.7), x, h + 0.012, z); t.rotation.x = Math.PI / 2; return g; };
const octa = (k, x, y, z, r, rot, col = 0xe6f2f6) => { const o = k.add(new THREE.OctahedronGeometry(r), new THREE.MeshStandardMaterial({ color: col, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.88, flatShading: true }), x, y, z); o.rotation.set(rot * 0.3, rot, 0); return o; };

/* ---------- growing crystals ---------- */
export const LOES = { 20: 12, 30: 17, 40: 25, 50: 37, 60: 58 };
export const kristall = s => { const g = Math.min(s.m, LOES[s.temp]), rest = s.m - g, out = s.kuehl === 'aus' ? 0 : Math.max(0, g - LOES[20]); return { g, rest, out }; };
const modeKristall = {
  cam: [V(0.3, 0.7, 1.35), V(0, 0.24, 0)], schem: L3('Wie viel Alaun löst sich in 100 mL Wasser?', '100 mL 水能溶解多少明矾？', 'How much alum dissolves in 100 mL of water?'),
  init: { m: 10, temp: 20, kuehl: 'aus', keim: false },
  ctl: {
    m: { t: 'sl', min: 10, max: 60, step: 10, fmt: v => v + ' g', label: L3('Alaun im Glas', '杯中的明矾', 'Alum in the glass') },
    temp: { t: 'sl', min: 20, max: 60, step: 10, fmt: v => v + ' °C', label: L3('Temperatur beim Lösen', '溶解时的温度', 'Temperature when dissolving') },
    kuehl: { t: 'seg', label: L3('Danach auf 20 °C abkühlen', '然后冷却到 20 °C', 'Then cool to 20 °C'), opts: [['aus', L3('noch nicht', '还没有', 'not yet')], ['schnell', L3('schnell in kaltem Wasser', '在冷水中快速冷却', 'quickly in cold water')], ['langsam', L3('langsam über Tage', '几天内慢慢冷却', 'slowly over days')]] },
    keim: { t: 'tog', label: L3('Impfkristall am Faden (nach dem Filtrieren)', '用线吊一颗晶种（过滤之后）', 'Seed crystal on a thread (after filtering)') }
  },
  see(s) { const c = kristall(s); return [`l:${s.m}:${s.temp}:${c.rest ? 0 : 1}`, ...(s.kuehl !== 'aus' && c.out > 0 ? [`k:${s.kuehl}:${s.keim ? 1 : 0}`] : [])]; },
  ro(s) {
    const c = kristall(s); if (s.kuehl === 'aus') return fill(L3('Bei {t} °C: {g} g gelöst', '{t} °C 时：溶解 {g} g', 'at {t} °C: {g} g dissolved'), { t: s.temp, g: c.g }) + (c.rest ? fill(L3(' · {r} g liegen noch am Boden', ' · 还有 {r} g 沉在杯底', ' · {r} g still lie at the bottom'), { r: c.rest }) : T(L3(' · alles gelöst', ' · 全部溶解', ' · all dissolved')));
    return fill(L3('Bei 20 °C bleiben {b} g gelöst · {o} g sind auskristallisiert', '20 °C 时还有 {b} g 溶解着 · 结晶出 {o} g', 'at 20 °C {b} g stay dissolved · {o} g have crystallised'), { b: Math.min(c.g, 12), o: c.out }) + (c.out ? T(s.kuehl === 'schnell' ? L3(' · viele kleine Kristalle', ' · 许多小晶体', ' · many small crystals') : s.keim ? L3(' · ein großer Kristall', ' · 一颗大晶体', ' · one large crystal') : L3(' · einige mittelgroße Kristalle', ' · 几颗中等大小的晶体', ' · some medium-sized crystals')) : '');
  },
  draw(s, g) {
    const A = g.axes({ x0: 15, x1: 65, y0: 0, y1: 65, xs: [20, 30, 40, 50, 60], ys: [0, 20, 40, 60], xl: '°C', yl: 'g' }), t = Object.keys(LOES).map(Number); g.path(t.map(x => [A.X(x), A.Y(LOES[x])]), 'stroke:#2f6fae;stroke-width:2.2'); t.forEach(x => A.dot(x, LOES[x], COL.blue, 3));
    if (s.hide) return; const c = kristall(s); A.dot(s.temp, c.g, COL.red, 5); if (s.kuehl !== 'aus' && c.out) { A.seg(20, 12, 20, c.g, 'stroke:#2e8a6e;stroke-width:5'); A.seg(s.temp, c.g, 20, c.g, 'stroke:#c44832;stroke-width:1.4;stroke-dasharray:4 3'); g.tx(A.X(20) + 8, A.Y((12 + c.g) / 2), fill(L3('{o} g Kristalle', '{o} g 晶体', '{o} g of crystals'), { o: c.out }), 9, 'start', COL.green, 700); }
  },
  build(s, k) {
    const r = 0.21, h = 0.42, c = kristall(s), y0 = 0.016, R = rng(7), wm = s.kuehl === 'aus' && s.temp > 20;
    if (wm) { k.cyl(0.27, 0.05, 0x39424a, 0, 0.025, 0, 40); k.cyl(0.24, 0.006, new THREE.MeshStandardMaterial({ color: 0xd2502a, emissive: 0xd2502a, emissiveIntensity: (s.temp - 20) / 50 }), 0, 0.052, 0, 40); }
    const dy = wm ? 0.055 : 0, b = beaker(k, 0, 0, r, h); b.position.y += dy; k.cyl(r - 0.006, 0.3, k.glass(0x9fd0e2, 0.28), 0, 0.165 + dy, 0, 40); if (s.kuehl === 'schnell') { k.cyl(0.4, 0.12, k.glass(0x7fb9dc, 0.35), 0, 0.066, 0, 48); for (let i = 0; i < 9; i++) { const a = i * 0.7; k.box(0.045, 0.045, 0.045, k.glass(0xf0f8ff, 0.75), 0.3 * Math.cos(a), 0.12, 0.3 * Math.sin(a)).rotation.y = a; } }
    k.rod(V(0.12, 0.06 + dy, -0.08), V(0.17, 0.52 + dy, -0.12), 0.008, k.glass(0xf2f6f8, 0.75)); k.rod(V(0.12, 0.06 + dy, -0.08), V(0.12 + 0.05 * (0.1 + 0.8 * ((s.kuehl === 'aus' ? s.temp : 20) / 80)), 0.06 + dy + 0.46 * (0.1 + 0.8 * ((s.kuehl === 'aus' ? s.temp : 20) / 80)), -0.08 - 0.04 * (0.1 + 0.8 * ((s.kuehl === 'aus' ? s.temp : 20) / 80))), 0.0045, k.mat(0xc44832)); if (!s.hide) k.label(V(0.17, 0.52 + dy, -0.12), (s.kuehl === 'aus' ? s.temp : 20) + ' °C');
    if (s.hide) return;
    for (let i = 0; i < Math.round(c.rest * 2.2); i++) { const a = R() * 6.283, q = Math.sqrt(R()) * 0.17; octa(k, q * Math.cos(a), y0 + 0.012 + R() * 0.02 + dy, q * Math.sin(a), 0.012, R() * 3, 0xf4f6f7); }
    const top = 0.46; if (s.keim) { k.rod(V(-0.23, top, 0), V(0.23, top, 0), 0.007, k.mat(0xb98a4f)); k.rod(V(0, top, 0), V(0, 0.2, 0), 0.0018, k.mat(0x6d757c)); }
    if (c.out && s.kuehl === 'schnell') for (let i = 0; i < Math.round(c.out * 3.4); i++) { const a = R() * 6.283, q = Math.sqrt(R()) * 0.18; octa(k, q * Math.cos(a), y0 + 0.013 + R() * 0.028, q * Math.sin(a), 0.0135, R() * 3); }
    else if (c.out && s.keim) octa(k, 0, 0.17, 0, 0.0225 * Math.cbrt(c.out + 0.5), 0.5); else if (c.out) for (let i = 0; i < 9; i++) { const a = i * 2.4, q = 0.05 * Math.sqrt(i); octa(k, q * Math.cos(a), y0 + 0.02, q * Math.sin(a), 0.0225 * Math.cbrt(c.out / 9), i); }
    if (s.keim && !c.out) octa(k, 0, 0.19, 0, 0.014, 0.5);
  }
};

/* ---------- rust ---------- */
const satt = (t, tau) => 100 * (1 - Math.exp(-t / tau));
export const REIHE = {
  A: [[L3('trockene Luft', '干燥空气', 'dry air'), () => 0], [L3('abgekochtes Wasser + Öl', '煮沸过的水 + 油层', 'boiled water + oil'), () => 0], [L3('Wasser + Luft', '水 + 空气', 'water + air'), t => satt(t, 9)], [L3('Salzwasser + Luft', '盐水 + 空气', 'salt water + air'), t => satt(t, 3)]],
  B: [[L3('ohne Schutz', '没有保护', 'no protection'), t => satt(t, 3)], [L3('lackiert', '涂漆', 'painted'), () => 0], [L3('lackiert, zerkratzt', '涂漆，有划痕', 'painted, scratched'), t => satt(t, 3) * 0.15], [L3('verzinkt, zerkratzt', '镀锌，有划痕', 'zinc-coated, scratched'), () => 0]]
};
const RC = new THREE.Color(0xa8481c), FE = new THREE.Color(0x9aa3a9);
const modeRost = {
  cam: [V(0.2, 0.6, 1.6), V(0, 0.27, 0)], schem: L3('Rostige Fläche in Prozent', '生锈的面积（%）', 'Rusty area in per cent'),
  init: { reihe: 'A', tag: 0 },
  ctl: {
    reihe: { t: 'seg', label: L3('Versuchsreihe', '实验组', 'Series'), opts: [['A', L3('Was braucht Rost?', '生锈需要什么？', 'What does rust need?')], ['B', L3('Schutz im Salzwasser', '盐水中的保护', 'Protection in salt water')]], on: s => { s.tag = 0; } },
    tag: { t: 'sl', min: 0, max: 14, step: 1, fmt: v => v + '', label: L3('Tag', '第几天', 'Day') }
  },
  see: s => [`r:${s.reihe}:${s.tag}`],
  ro: s => fill(L3('Tag {t}: ', '第 {t} 天：', 'day {t}: '), { t: s.tag }) + REIHE[s.reihe].map(([n, f], i) => (i + 1) + ' → ' + sg(f(s.tag)) + ' %').join(' · '),
  draw(s, g) { const nm = REIHE[s.reihe]; [0, 25, 50, 75, 100].forEach(p => { const x = 150 + p * 1.7; g.line(x, 10, x, 164, 'stroke:var(--line);stroke-width:.6'); g.tx(x, 175, p + '', 8); }); nm.forEach(([n, f], i) => { const y = 16 + i * 37; g.tx(144, y + 16, (i + 1) + ' ' + T(n), 8.5, 'end', 'var(--text)', 600); if (s.hide) g.tx(158, y + 17, '?', 11, 'start'); else g.rect(150, y, f(s.tag) * 1.7, 24, 'fill:#a8481c;opacity:.85'); }); },
  build(s, k) {
    k.box(1.16, 0.04, 0.2, 0xb98a4f, 0, 0.02, 0); k.box(1.16, 0.03, 0.2, 0xb98a4f, 0, 0.32, 0); [-0.56, 0.56].forEach(x => k.box(0.03, 0.3, 0.2, 0xa87b42, x, 0.17, 0));
    REIHE[s.reihe].forEach(([n, f], i) => {
      const x = -0.405 + i * 0.27, B = s.reihe === 'B', q = s.hide ? 0 : f(s.tag) / 100, wet = B || i > 0, salt = B || i === 3; k.add(new THREE.CylinderGeometry(0.062, 0.062, 0.42, 28, 1, true), k.glass(0xdcecf2, 0.28), x, 0.29, 0); k.ball(0.062, k.glass(0xdcecf2, 0.2), x, 0.085, 0);
      if (wet) k.cyl(0.058, i === 1 && !B ? 0.28 : 0.15, k.glass(salt ? 0x8cc3c9 : 0x9fd0e2, 0.34), x, i === 1 && !B ? 0.22 : 0.155, 0); if (i === 1 && !B) k.cyl(0.058, 0.04, k.glass(0xe0b52e, 0.65), x, 0.38, 0); if (i === 0 && !B) for (let j = 0; j < 14; j++) k.ball(0.012, 0xf4f4f0, x + 0.035 * Math.cos(j * 2.4) * Math.sqrt(j / 14), 0.058 + (j % 3) * 0.012, 0.035 * Math.sin(j * 2.4) * Math.sqrt(j / 14));
      if ((!B && i !== 1) && i === 0) k.cyl(0.055, 0.05, 0x8f5a3a, x, 0.505, 0);
      const lack = B && (i === 1 || i === 2), zn = B && i === 3, base = lack ? new THREE.Color(0x2f6fae) : zn ? new THREE.Color(0xc4ced4) : FE.clone().lerp(RC, q), m = () => k.mat(base, { metalness: lack ? 0.1 : 0.55 * (1 - q), roughness: 0.4 + 0.5 * q }); k.cyl(0.011, 0.26, m(), x, 0.235, 0.0); k.cyl(0.026, 0.01, m(), x, 0.37, 0); const sp = k.add(new THREE.ConeGeometry(0.011, 0.03, 12), m(), x, 0.09, 0); sp.rotation.x = Math.PI;
      if (B && i >= 2) k.box(0.0075, 0.075, 0.004, i === 2 ? FE.clone().lerp(RC, s.hide ? 0 : Math.min(1, q / 0.15)) : 0x8b949a, x, 0.17, 0.0105); if (!lack && !zn && q > 0.08) { const R = rng(11 + i); for (let j = 0; j < Math.round(q * 40); j++) { const a = R() * 6.283; k.ball(0.004 + R() * 0.004, 0x8f3d15, x + 0.012 * Math.cos(a), 0.11 + R() * 0.25, 0.012 * Math.sin(a)); } } if (B && i === 2 && q > 0.02) { const R = rng(5); for (let j = 0; j < Math.round(q * 90); j++) k.ball(0.0045, 0x8f3d15, x + (R() - 0.5) * 0.014, 0.135 + R() * 0.075, 0.013); }
      k.label(V(x, 0.0, 0.14), (i + 1) + '');
    });
  }
};

/* ---------- warm or cold ---------- */
export const ST = { cacl: { q: 730, n: L3('Calciumchlorid + Wasser', '氯化钙 + 水', 'calcium chloride + water') }, kalk: { q: 1160, n: L3('Branntkalk + Wasser', '生石灰 + 水', 'quicklime + water') }, harn: { q: -250, n: L3('Harnstoff + Wasser', '尿素 + 水', 'urea + water') }, brause: { q: -260, n: L3('Natron + Zitronensäure + Wasser', '小苏打 + 柠檬酸 + 水', 'baking soda + citric acid + water') } };
export const dT = s => ST[s.st].q * s.m / (4.18 * (100 + s.m));
const endT = s => 20 + Math.round(dT(s));
const modeTemp = {
  cam: [V(0.3, 0.78, 1.5), V(0, 0.37, 0)], schem: L3('Temperatur im Becher', '杯中的温度', 'Temperature in the cup'),
  init: { st: 'cacl', m: 10, mix: false },
  ctl: {
    st: { t: 'seg', label: L3('Stoffe', '物质', 'Substances'), opts: Object.keys(ST).map(x => [x, ST[x].n]), on: s => { s.mix = false; } },
    m: { t: 'seg', label: L3('Masse des Feststoffs in 100 mL Wasser', '放入 100 mL 水中的固体质量', 'Mass of solid in 100 mL of water'), opts: [[5, '5 g'], [10, '10 g'], [20, '20 g']], on: s => { s.mix = false; } },
    mix: { t: 'tog', label: L3('Zusammengeben und rühren', '混合并搅拌', 'Combine and stir') }
  },
  see: s => (s.mix ? [`m:${s.st}:${s.m}`] : []),
  ro(s) { const t = endT(s), d = t - 20; return T(ST[s.st].n) + ' · ' + (s.mix ? fill(L3('20 °C → {t} °C · Änderung {d} °C · ', '20 °C → {t} °C · 变化 {d} °C · ', '20 °C → {t} °C · change {d} °C · '), { t: sg(t), d: (d > 0 ? '+' : '') + sg(d) }) + T(d > 0 ? L3('Wärme wird frei', '放出热量', 'heat is released') : L3('Wärme wird aufgenommen', '吸收热量', 'heat is taken in')) : '20 °C'); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 5, y0: 0, y1: 70, xs: [0, 1, 2, 3, 4], ys: [0, 10, 20, 30, 40, 50, 60], xl: 'min', yl: '°C' }); if (s.hide) return; const e = endT(s), f = t => (t < 1 || !s.mix ? 20 : 20 + (e - 20) * (1 - Math.exp(-(t - 1) * 3.2)) - (e - 20) * 0.01 * (t - 1));
    A.seg(0, 20, 5, 20, 'stroke:#8a8f94;stroke-width:1;stroke-dasharray:4 3'); A.fn(f, !s.mix ? COL.grey : e > 20 ? COL.red : COL.blue, 2.6); if (s.mix) { A.seg(1, 0, 1, 66, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:2 3'); g.tx(A.X(1) + 4, 20, T(L3('zusammengegeben', '混合', 'combined')), 8, 'start'); }
  },
  build(s, k) {
    const t = s.mix && !s.hide ? endT(s) : 20, r = 0.18; k.add(new THREE.CylinderGeometry(r, r * 0.86, 0.34, 40, 1, true), k.mat(0xf4f3ee, { roughness: 0.95, side: THREE.DoubleSide }), 0, 0.18, 0); k.cyl(r * 0.86, 0.02, 0xf4f3ee, 0, 0.012, 0, 40); k.cyl(r * 0.96, 0.006, new THREE.MeshStandardMaterial({ color: 0x9fd0e2, transparent: true, opacity: 0.8 }), 0, 0.285, 0, 40);
    k.rod(V(0.06, 0.12, 0), V(0.1, 0.82, 0), 0.014, k.glass(0xf2f6f8, 0.7)); const p = 0.42 + 0.36 * (t / 70); k.rod(V(0.06, 0.12, 0), V(0.06 + 0.04 * (p - 0.12) / 0.7, p, 0), 0.007, k.mat(0xc44832)); k.label(V(0.1, 0.8, 0), t + ' °C');
    const dish = 0.52; k.cyl(0.11, 0.012, 0xdfe6ea, -dish, 0.008, 0.12, 36); if (!s.mix || s.hide) { const n = 14 + s.m * 3, R = rng(3); for (let i = 0; i < n; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * 0.075; k.ball(0.011, 0xfbfbf7, -dish + q * Math.cos(a), 0.024 + (1 - q / 0.075) * 0.028 * R(), 0.12 + q * Math.sin(a)); } }
    if (s.st === 'brause' && s.mix && !s.hide) { const R = rng(9); for (let i = 0; i < 36; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * 0.15; k.ball(0.007 + R() * 0.009, k.glass(0xffffff, 0.75), q * Math.cos(a), 0.29 + R() * 0.05, q * Math.sin(a)); } }
    if (s.mix && !s.hide) { const hot = t > 20, c = hot ? 0xd2502a : 0x2f7fc0; [[1, 0], [-0.5, 0.87], [-0.5, -0.87]].forEach(([x, z]) => { const a = V(x * 0.21, 0.17, z * 0.21), b = V(x * 0.4, 0.17, z * 0.4); k.arrow(hot ? a : b, hot ? b : a, 0.01, k.mat(c)); }); k.label(V(0.42, 0.19, 0.02), T(hot ? L3('Wärme nach außen', '热量向外', 'heat outwards') : L3('Wärme nach innen', '热量向内', 'heat inwards'))); }
  }
};

/* ---------- putting out fires ---------- */
export const ERG = {
  'holz:wasser': [1, 'w', L3('Gelöscht: Wasser kühlt das Holz unter die Zündtemperatur.', '已扑灭：水把木头冷却到着火温度以下。', 'Out: water cools the wood below its ignition temperature.')],
  'holz:deckel': [1, 'o', L3('Gelöscht: Ohne neuen Sauerstoff erstickt das kleine Feuer.', '已扑灭：没有新的氧气，小火被闷灭。', 'Out: without new oxygen the small fire is smothered.')],
  'holz:co2': [0.5, 'o', L3('Die Flammen sind weg, aber die Glut ist noch heiß. Das Feuer kann wieder aufflammen.', '火焰没了，但余烬还很热，可能复燃。', 'The flames are gone, but the embers are still hot. The fire can flare up again.')],
  'fett:wasser': [-1, '', L3('GEFAHR: Fettexplosion! Wasser wird schlagartig zu Dampf und reißt brennendes Fett mit.', '危险：油火爆燃！水瞬间变成蒸汽，把燃烧的油带到空中。', 'DANGER: fat explosion! Water turns to steam at once and carries burning fat with it.')],
  'fett:deckel': [1, 'o', L3('Gelöscht: Der Deckel sperrt den Sauerstoff aus. Herd aus, Deckel lange drauflassen!', '已扑灭：锅盖隔绝了氧气。关火，锅盖要盖很久！', 'Out: the lid keeps oxygen away. Turn off the cooker, leave the lid on for a long time!')],
  'fett:co2': [0, '', L3('Ungeeignet: Der Strahl kann Fett herausschleudern, und das heiße Fett entzündet sich wieder.', '不合适：喷射气流可能把油溅出来，热油还会重新着火。', 'Unsuitable: the jet can blow fat out, and the hot fat ignites again.')],
  'strom:wasser': [-1, '', L3('GEFAHR: Wasser leitet Strom. Stromschlag möglich!', '危险：水能导电，可能触电！', 'DANGER: water conducts electricity. Electric shock possible!')],
  'strom:deckel': [1, 'o', L3('Zuerst den Strom abschalten. Dann erstickt eine Löschdecke das kleine Feuer.', '先切断电源，然后用灭火毯闷灭小火。', 'Switch off the power first. Then a fire blanket smothers the small fire.')],
  'strom:co2': [1, 'o', L3('Gelöscht: CO₂ verdrängt den Sauerstoff, leitet nicht und hinterlässt nichts. Danach Stecker ziehen.', '已扑灭：CO₂ 赶走氧气，不导电，也不留残渣。之后拔掉插头。', 'Out: CO₂ displaces the oxygen, does not conduct and leaves nothing behind. Then unplug the device.')]
};
const modeFeuer = {
  cam: [V(0.3, 0.8, 1.7), V(0, 0.3, 0)], schem: L3('Das Branddreieck', '燃烧三角形', 'The fire triangle'),
  init: { brand: 'holz', mittel: 'wasser', los: false },
  ctl: {
    brand: { t: 'seg', label: L3('Was brennt?', '什么在燃烧？', 'What is burning?'), opts: [['holz', L3('Holz', '木头', 'wood')], ['fett', L3('Fett im Topf', '锅里的油', 'fat in a pot')], ['strom', L3('Elektrogerät', '电器', 'electrical device')]], on: s => { s.los = false; } },
    mittel: { t: 'seg', label: L3('Womit löschen?', '用什么灭火？', 'Put it out with'), opts: [['wasser', L3('Wasser', '水', 'water')], ['deckel', L3('Deckel oder Löschdecke', '锅盖或灭火毯', 'lid or fire blanket')], ['co2', L3('CO₂-Löscher', 'CO₂ 灭火器', 'CO₂ extinguisher')]], on: s => { s.los = false; } },
    los: { t: 'tog', label: L3('Löschversuch starten', '开始灭火', 'Try to put it out') }
  },
  see: s => (s.los ? [`f:${s.brand}:${s.mittel}`] : []),
  ro: s => (s.los ? T(ERG[s.brand + ':' + s.mittel][2]) : T(L3('Es brennt.', '正在燃烧。', 'It is burning.'))),
  draw(s, g) {
    const e = s.los && !s.hide ? ERG[s.brand + ':' + s.mittel] : [0, '', null], P = [[170, 18], [70, 158], [270, 158]], L = [[L3('Wärme', '热量', 'heat'), 'w'], [L3('Brennstoff', '可燃物', 'fuel'), 'b'], [L3('Sauerstoff', '氧气', 'oxygen'), 'o']];
    g.poly(P, 'fill:' + (e[0] >= 1 ? '#8a8f94' : '#d2802a') + ';opacity:.25'); [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => { const cut = L[a][1] === e[1] || L[b][1] === e[1]; g.line(P[a][0], P[a][1], P[b][0], P[b][1], `stroke:${cut ? '#8a8f94' : '#c44832'};stroke-width:${cut ? 1.5 : 4}` + (cut ? ';stroke-dasharray:5 4' : '')); });
    P.forEach(([x, y], i) => { const off = L[i][1] === e[1]; g.dot(x, y, off ? COL.grey : COL.red, 7); g.tx(x + (i === 1 ? -12 : 12), y + 4, T(L[i][0]), 10, i === 1 ? 'end' : 'start', off ? COL.grey : 'var(--text)', 700); if (off) { g.line(x - 9, y - 9, x + 9, y + 9, 'stroke:#2e8a6e;stroke-width:3'); g.line(x - 9, y + 9, x + 9, y - 9, 'stroke:#2e8a6e;stroke-width:3'); } });
  },
  build(s, k) {
    const e = s.los && !s.hide ? ERG[s.brand + ':' + s.mittel][0] : null, burn = e === null || e === 0 || e === -1, R = rng(4), top = s.brand === 'holz' ? 0.12 : s.brand === 'fett' ? 0.27 : 0.3;
    const fl = (x, y, z, h, w = 0.05) => { const c = k.add(new THREE.ConeGeometry(w, h, 14), new THREE.MeshStandardMaterial({ color: 0xff8a1e, emissive: 0xff6a10, emissiveIntensity: 0.9, transparent: true, opacity: 0.82 }), x, y + h / 2, z, false); c.rotation.z = (R() - 0.5) * 0.25; k.add(new THREE.ConeGeometry(w * 0.55, h * 0.6, 12), new THREE.MeshStandardMaterial({ color: 0xffe07a, emissive: 0xffd24a, emissiveIntensity: 1 }), x, y + h * 0.3, z, false); };
    if (s.brand === 'holz') { k.cyl(0.3, 0.012, 0x6d6a66, 0, 0.006, 0, 40); [0, 1.05, 2.1].forEach((a, i) => { const o = k.cyl(0.032, 0.42, e === 0.5 ? 0x5a2a1a : 0x7a5230, 0, 0.045 + i * 0.03, 0); o.rotation.set(0, 0, Math.PI / 2); o.rotation.order = 'YXZ'; o.rotation.y = a; }); if (e === 0.5) for (let i = 0; i < 12; i++) k.ball(0.014, new THREE.MeshStandardMaterial({ color: 0xff4a10, emissive: 0xff3a08, emissiveIntensity: 1 }), (R() - 0.5) * 0.26, 0.1 + R() * 0.03, (R() - 0.5) * 0.2); }
    else if (s.brand === 'fett') { k.box(0.7, 0.05, 0.55, 0x2f363b, 0, 0.025, 0); k.add(new THREE.CylinderGeometry(0.2, 0.19, 0.2, 40, 1, true), k.mat(0xaab4ba, { metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide }), 0, 0.15, 0); k.cyl(0.195, 0.01, 0xd8a23a, 0, 0.2, 0, 40); [-0.24, 0.24].forEach(x => k.box(0.08, 0.02, 0.05, 0x26282a, x, 0.22, 0)); }
    else { k.box(0.42, 0.28, 0.3, 0x59636b, 0, 0.14, 0); k.box(0.3, 0.16, 0.01, 0x26323a, -0.03, 0.15, 0.155); k.tube([V(0.21, 0.05, -0.05), V(0.4, 0.02, 0.05), V(0.6, 0.02, -0.1), V(0.75, 0.05, -0.25)], 0.009, k.mat(0x26282a)); }
    if (burn) { const n = e === -1 && s.brand === 'fett' ? 26 : 7, sp = n > 10 ? 0.3 : 0.12; for (let i = 0; i < n; i++) { const a = R() * 6.283, q = Math.sqrt(R()) * sp; fl(q * Math.cos(a), top - 0.05 + (n > 10 ? R() * 0.4 : 0), q * Math.sin(a) * 0.8, 0.16 + R() * (n > 10 ? 0.26 : 0.14), 0.04 + R() * (n > 10 ? 0.06 : 0.02)); } }
    if (e === null) return;
    if (s.mittel === 'wasser') { for (let i = 0; i < 26; i++) k.ball(0.011, k.glass(0x5aa8d8, 0.75), -0.45 + 0.45 * (i / 26) + (R() - 0.5) * 0.05, 0.75 - 0.4 * (i / 26) ** 2 + (R() - 0.5) * 0.05, (R() - 0.5) * 0.08); k.cyl(0.08, 0.14, 0x2f6fae, -0.52, 0.78, 0).rotation.z = 0.9; if (s.brand === 'holz') for (let i = 0; i < 8; i++) k.ball(0.04 + R() * 0.03, k.glass(0xe8ecee, 0.4), (R() - 0.5) * 0.25, 0.25 + R() * 0.3, (R() - 0.5) * 0.2); if (s.brand === 'strom') k.label(V(0, 0.42, 0.1), '⚡'); }
    if (s.mittel === 'deckel') { if (s.brand === 'fett') { k.cyl(0.212, 0.018, 0x8d979e, 0, 0.26, 0, 40); k.ball(0.022, 0x26282a, 0, 0.29, 0); } else { const w = s.brand === 'holz' ? [0.6, 0.02, 0.5, 0.17] : [0.56, 0.02, 0.42, 0.3]; k.box(w[0], w[1], w[2], 0xc44832, 0, w[3], 0); [-1, 1].forEach(q => { k.box(0.02, w[3], w[2], 0xb03c28, q * w[0] / 2, w[3] / 2, 0); k.box(w[0], w[3], 0.02, 0xb03c28, 0, w[3] / 2, q * w[2] / 2); }); } }
    if (s.mittel === 'co2') { k.cyl(0.07, 0.34, 0xc02a20, 0.62, 0.19, 0.2); k.ball(0.07, 0xc02a20, 0.62, 0.36, 0.2); k.rod(V(0.6, 0.42, 0.2), V(0.38, 0.42, 0.12), 0.014, k.mat(0x26282a)); const c = k.add(new THREE.ConeGeometry(0.05, 0.13, 20), k.mat(0x26282a), 0.33, 0.41, 0.1); c.rotation.z = -1.4; for (let i = 0; i < 24; i++) { const t = R(); k.ball(0.03 + 0.05 * t, k.glass(0xf0f4f6, 0.35), 0.27 - 0.34 * t, 0.4 - 0.16 * t + (R() - 0.5) * 0.1 * t, 0.09 - 0.08 * t + (R() - 0.5) * 0.18 * t); } }
  }
};

window.Sims = window.Sims || {};
window.Sims.versuch8_3d = makeSim({ kristall: modeKristall, rost: modeRost, temp: modeTemp, feuer: modeFeuer });
