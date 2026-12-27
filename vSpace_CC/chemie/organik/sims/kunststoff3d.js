/* Plastics and dyes – lessons C-C09, C-C10, C-D28, C-D29, built on mathe/idee/sims/kit3d.js (ES module).
   init.mode:
   'netz'   C-C09 three unknown samples: keys probe 'A' (elastomer) | 'B' (thermoset) | 'C' (thermoplastic), T 20…300 °C (20), kraft 'ohne'|'zieh'|'los', innen (show the chains); seen 'z:<probe>:<kraft>' (at 20 °C) 'w:<probe>' (at 300 °C) 'i:<probe>'
   'abbau'  C-C10 cup rotting: keys st 'pe'|'pla'|'papier', ort 'komp'|'garten'|'meer', t 0…52 weeks (4); seen 'a:<st>:<ort>:<t>'
   'kette'  C-D28 step-growth from 40 monomers: keys typ 'nylon'|'pet', L 0…39 links; seen 'l:<L>' 't:<typ>'
   'azo'    C-D29 azo dye: keys kuppl, don 'h'|'oh'|'nme2', akz 'h'|'no2'; seen 'd:<don>:<akz>' (only when coupled)
   Registers window.Sims.kunststoff3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* ---------- three samples ---------- */
const ART = { A: 'elasto', B: 'duro', C: 'thermo' };
export const zustand = s => { const a = ART[s.probe]; if (a === 'thermo') return s.T >= 140 ? 'fluessig' : s.T >= 100 ? 'weich' : 'fest'; if (a === 'elasto') return s.T >= 260 ? 'zersetzt' : 'fest'; return s.T >= 300 ? 'zersetzt' : 'fest'; };
export const laenge = s => { const a = ART[s.probe], z = zustand(s); if (z === 'fluessig' || z === 'zersetzt' || s.kraft === 'ohne') return 100; if (a === 'elasto') return s.kraft === 'zieh' ? 220 : 100; if (a === 'duro') return 100; return s.kraft === 'zieh' ? 160 : 155; };
const ZT = { fluessig: L3('geschmolzen: fließt in die Schale', '熔化：流进盘子里', 'melted: flows into the dish'), weich: L3('weich', '变软', 'soft'), fest: L3('fest', '固态', 'solid'), zersetzt: L3('verkohlt und raucht, schmilzt aber nicht', '炭化冒烟，但不熔化', 'chars and smokes but does not melt') };
const modeNetz = {
  cam: [V(0.25, 0.75, 1.6), V(0, 0.38, 0)], schem: L3('Länge des Streifens in Prozent', '样条的长度（%）', 'Length of the strip in per cent'),
  init: { probe: 'A', T: 20, kraft: 'ohne', innen: false },
  ctl: {
    probe: { t: 'seg', label: L3('Probe', '样品', 'Sample'), opts: [['A', 'A'], ['B', 'B'], ['C', 'C']], on: s => { s.kraft = 'ohne'; s.T = 20; } },
    kraft: { t: 'seg', label: L3('Mit gleicher Kraft ziehen', '用同样的力拉', 'Pull with the same force'), opts: [['ohne', L3('noch nicht', '还没有', 'not yet')], ['zieh', L3('ziehen', '拉', 'pull')], ['los', L3('loslassen', '松开', 'let go')]] },
    T: { t: 'sl', min: 20, max: 300, step: 20, fmt: v => v + ' °C', label: L3('Temperatur (Heißluft)', '温度（热风）', 'Temperature (hot air)') },
    innen: { t: 'tog', label: L3('Ketten im Innern zeigen', '显示内部的分子链', 'Show the chains inside') }
  },
  see: s => [...(s.T === 20 && s.kraft !== 'ohne' ? [`z:${s.probe}:${s.kraft}`] : []), ...(s.T >= 300 ? ['w:' + s.probe] : []), ...(s.innen ? ['i:' + s.probe] : [])],
  ro: s => fill(L3('Probe {p} bei {t} °C: ', '样品 {p}，{t} °C：', 'sample {p} at {t} °C: '), { p: s.probe, t: s.T }) + T(ZT[zustand(s)]) + (['fluessig', 'zersetzt'].includes(zustand(s)) ? '' : fill(L3(' · Länge {l} %', ' · 长度 {l} %', ' · length {l} %'), { l: laenge(s) })),
  draw(s, g) { const z = zustand(s); [0, 50, 100, 150, 200].forEach(p => { const x = 60 + p * 1.15; g.line(x, 16, x, 150, 'stroke:var(--line);stroke-width:.6'); g.tx(x, 163, p + '', 8); }); g.line(175, 10, 175, 150, 'stroke:#8a8f94;stroke-width:1.4;stroke-dasharray:4 3'); g.tx(179, 14, T(L3('vorher', '原长', 'before')), 8, 'start'); if (s.hide) return; if (z === 'fluessig' || z === 'zersetzt') { g.tx(170, 86, T(ZT[z]), 10, 'middle', COL.red, 700); return; } g.rect(60, 55, laenge(s) * 1.15, 44, 'fill:' + ({ A: '#c44832', B: '#6d757c', C: '#2f6fae' })[s.probe] + ';opacity:.85'); },
  build(s, k) {
    const a = ART[s.probe], z = s.hide ? 'fest' : zustand(s), L0 = 0.25, L = L0 * (s.hide ? 1 : laenge(s) / 100), X = -0.42, top = 0.78, col = { A: 0xc44832, B: 0x59636b, C: 0x3f86c6 }[s.probe]; k.box(0.42, 0.03, 0.3, 0x59636b, X, 0.015, 0); k.cyl(0.012, 0.85, 0xaab4ba, X - 0.16, 0.44, -0.06); k.rod(V(X - 0.16, top + 0.02, -0.06), V(X + 0.03, top + 0.02, 0), 0.009, k.mat(0xaab4ba)); k.box(0.12, 0.035, 0.05, 0x2f363b, X, top + 0.01, 0);
    if (z === 'fluessig') { k.cyl(0.13, 0.02, 0xe3e8ea, X, 0.045, 0, 40); k.cyl(0.095, 0.014, col, X, 0.06, 0, 40); k.box(0.05, 0.03, 0.02, col, X, top - 0.02, 0); k.rod(V(X, top - 0.03, 0), V(X, 0.07, 0), 0.007, k.mat(col)); } else {
      const c = z === 'zersetzt' ? 0x1c1a19 : col, w = 0.075 * Math.sqrt(L0 / L), neck = a === 'thermo' && L > L0; if (neck) { k.box(0.075, L * 0.18, 0.022, c, X, top - L * 0.09, 0); k.box(0.05, L * 0.64, 0.018, c, X, top - L * 0.5, 0); k.box(0.075, L * 0.18, 0.022, c, X, top - L * 0.91, 0); } else k.box(w, L, 0.022, c, X, top - L / 2, 0);
      k.box(0.12, 0.035, 0.05, 0x2f363b, X, top - L - 0.012, 0); if (s.kraft === 'zieh' && !s.hide) { k.arrow(V(X, top - L - 0.03, 0), V(X, top - L - 0.17, 0), 0.009, k.mat(0xb8862b)); }
      if (z === 'zersetzt') { const R = rng(3); for (let i = 0; i < 12; i++) k.ball(0.02 + R() * 0.025, k.glass(0x6d6a66, 0.35), X + (R() - 0.5) * 0.14, top - 0.05 + R() * 0.25, (R() - 0.5) * 0.1); }
    }
    if (s.T > 20) { k.cyl(0.03, 0.16, 0xc44832, X + 0.27, 0.6, 0.08).rotation.z = 1.2; k.cyl(0.022, 0.05, 0x2f363b, X + 0.17, 0.638, 0.08).rotation.z = 1.2; } k.label(V(X, top + 0.03, 0), T(L3('Probe ', '样品 ', 'sample ')) + s.probe);
    if (!s.innen || s.hide) return;
    const CX = 0.32, W = 0.34, H = 0.44, y0 = 0.17, f = laenge(s) / 100, R = rng(17); k.box(W * 2 + 0.05, 0.03, 0.22, 0x59636b, CX, 0.015, 0); k.box(W * 2 + 0.03, H + 0.12, 0.01, 0xe9edef, CX, y0 + H / 2, -0.09); const n = 6, pt = [];
    for (let i = 0; i < n; i++) { const y = y0 + 0.03 + (H - 0.06) * i / (n - 1), P = [], fl = z === 'fluessig', am = a === 'duro' ? 0.018 : 0.034 * (f > 1.4 ? 0.22 : 1), ph = R() * 6; for (let j = 0; j <= 24; j++) P.push(V(CX - W * 0.92 + W * 1.84 * j / 24 + (fl ? 0.05 * Math.sin(j * 0.9 + ph) : 0), y + am * Math.sin(j * (a === 'duro' ? 1.3 : 0.85) + (a === 'duro' ? i : ph)) + (fl ? 0.06 * Math.sin(j * 0.31 + ph * 2) : 0), 0.03 * Math.sin(j * 0.6 + ph))); pt.push(P); k.tube(P, 0.0095, k.mat(z === 'zersetzt' ? 0x3a3532 : [0x2f6fae, 0x3f86c6, 0x5a9bd0][i % 3])); }
    const link = a === 'thermo' ? [] : a === 'elasto' ? [[0, 5], [1, 16], [2, 9], [3, 20], [4, 4], [0, 19], [2, 22], [4, 13]] : Array.from({ length: 5 * 9 }, (_, i) => [i % 5, 1 + 2.7 * Math.floor(i / 5) + (i % 2)]).map(([i, j]) => [i, Math.round(j)]);
    link.forEach(([i, j]) => { const u = pt[i][j], v = pt[i + 1][j]; if (z === 'zersetzt' && (i + j) % 2) return; k.rod(u, v, 0.008, k.mat(0xc44832)); });
    k.label(V(CX, y0 + H + 0.06, 0), T(a === 'thermo' ? L3('Ketten ohne Verknüpfung', '链之间没有连接', 'chains without links') : a === 'elasto' ? L3('wenige Verknüpfungen', '连接很少', 'few links') : L3('viele Verknüpfungen', '连接很多', 'many links')));
  }
};

/* ---------- rotting cup ---------- */
const sig = (t, m, w) => 100 * (1 + Math.exp(-m / w)) / (1 + Math.exp((t - m) / w));
export const rest = (st, ort, t) => (st === 'pe' ? 100 : st === 'pla' ? (ort === 'komp' ? sig(t, 7, 1.3) : ort === 'garten' ? 100 - 4 * t / 52 : 100 - 1 * t / 52) : ort === 'komp' ? sig(t, 4, 0.9) : ort === 'garten' ? sig(t, 14, 3) : sig(t, 10, 2.5));
const STN = { pe: L3('PE (aus Erdöl)', 'PE（来自石油）', 'PE (from crude oil)'), pla: L3('PLA (aus Maisstärke)', 'PLA（来自玉米淀粉）', 'PLA (from maize starch)'), papier: L3('Papier', '纸', 'paper') }, ORT = { komp: L3('Industriekompost, 60 °C', '工业堆肥，60 °C', 'industrial compost, 60 °C'), garten: L3('Gartenkompost, 20 °C', '花园堆肥，20 °C', 'garden compost, 20 °C'), meer: L3('Meer, 12 °C', '海水，12 °C', 'sea, 12 °C') };
const modeAbbau = {
  cam: [V(0.35, 0.75, 1.35), V(0, 0.24, 0)], schem: L3('Was vom Becher übrig ist (Prozent der Masse)', '杯子还剩多少（质量百分比）', 'What is left of the cup (per cent of its mass)'),
  init: { st: 'pla', ort: 'komp', t: 0 },
  ctl: {
    st: { t: 'seg', label: L3('Becher aus', '杯子的材料', 'Cup made of'), opts: Object.keys(STN).map(x => [x, STN[x]]) }, ort: { t: 'seg', label: L3('Ort', '地点', 'Place'), opts: Object.keys(ORT).map(x => [x, ORT[x]]) },
    t: { t: 'sl', min: 0, max: 52, step: 4, fmt: v => v + '', label: L3('Wochen', '周数', 'Weeks') }
  },
  see: s => [`a:${s.st}:${s.ort}:${s.t}`],
  ro: s => T(STN[s.st]) + ' · ' + T(ORT[s.ort]) + fill(L3(' · nach {t} Wochen: noch {r} %', ' · {t} 周后：还剩 {r} %', ' · after {t} weeks: {r} % left'), { t: s.t, r: sg(rest(s.st, s.ort, s.t)) }),
  draw(s, g) { const A = g.axes({ x0: 0, x1: 54, y0: 0, y1: 108, xs: [0, 10, 20, 30, 40, 50], ys: [0, 25, 50, 75, 100], xl: T(L3('Wochen', '周', 'weeks')), yl: '%' }); if (s.hide) return; A.fn(t => rest(s.st, s.ort, t), COL.blue, 2.4, 0, 52); A.dot(s.t, rest(s.st, s.ort, s.t), COL.red, 5); },
  build(s, k) {
    const q = s.hide ? 1 : rest(s.st, s.ort, s.t) / 100, m = s.ort === 'meer'; if (m) { k.box(0.95, 0.03, 0.6, 0xd9c79a, 0, 0.015, 0); k.box(0.95, 0.34, 0.6, k.glass(0x2f7fae, 0.3), 0, 0.2, 0); } else { k.box(0.95, 0.09, 0.6, s.ort === 'komp' ? 0x4a3524 : 0x6b4d31, 0, 0.045, 0); const R = rng(21); for (let i = 0; i < 70; i++) { const b = k.box(0.03 + R() * 0.03, 0.02, 0.03, [0x5b4229, 0x7a5c37, 0x6f7a34, 0x3a2a1c][i % 4], (R() - 0.5) * 0.88, 0.095, (R() - 0.5) * 0.54); b.rotation.y = R() * 3; } }
    if (s.ort === 'komp') { const R = rng(8); for (let i = 0; i < 9; i++) k.ball(0.035 + R() * 0.03, k.glass(0xf2f4f5, 0.18), (R() - 0.5) * 0.8, 0.35 + R() * 0.25, (R() - 0.5) * 0.4); }
    const col = { pe: 0xdfe8ee, pla: 0xcfe6c4, papier: 0xd8b98c }[s.st], N = 20, H = 8, y0 = m ? 0.05 : 0.1, hh = 0.26, R = rng(33), mat = () => k.mat(col, { side: THREE.DoubleSide, roughness: 0.5 }), geo = [];
    for (let j = 0; j < H; j++) for (let i = 0; i < N; i++) { const da = R(); if (da > q + 1e-9) continue; const r0 = 0.09 + 0.035 * j / H, r1 = 0.09 + 0.035 * (j + 1) / H, o = k.add(new THREE.CylinderGeometry(r1, r0, hh / H, 3, 1, true, 2 * Math.PI * i / N, 2 * Math.PI / N), mat(), 0, y0 + hh * (j + 0.5) / H, 0); if (q < 0.5) { o.position.y = y0 + (o.position.y - y0) * q * 1.6; } }
    if (q > 0.6) k.cyl(0.088, 0.008, mat(), 0, y0 + 0.004, 0, 40); k.label(V(0, y0 + hh * Math.max(0.25, Math.min(1, q * 1.6)) + 0.02, 0), T(STN[s.st]));
  }
};

/* ---------- step growth ---------- */
const NM = 40, ORD = (() => { const a = Array.from({ length: NM - 1 }, (_, i) => i), R = rng(5); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
export const ketten = L => { const on = new Set(ORD.slice(0, L)), c = []; let n = 1; for (let i = 0; i < NM - 1; i++) { if (on.has(i)) n++; else { c.push(n); n = 1; } } c.push(n); return { on, c, mean: NM / (NM - L), max: Math.max(...c) }; };
const TYP = { nylon: { n: L3('Nylon 6.6 (Polyamid)', '尼龙 6.6（聚酰胺）', 'nylon 6.6 (polyamide)'), g: '–COOH + H₂N–  →  –CO–NH– + H₂O', a: L3('Disäure', '二酸', 'diacid'), b: L3('Diamin', '二胺', 'diamine'), ca: 0xc8602c, cb: 0x3a63b8 }, pet: { n: L3('PET (Polyester)', 'PET（聚酯）', 'PET (polyester)'), g: '–COOH + HO–  →  –CO–O– + H₂O', a: L3('Disäure', '二酸', 'diacid'), b: L3('Diol', '二醇', 'diol'), ca: 0xc8602c, cb: 0x3f8f5c } };
const modeKette = {
  cam: [V(0.2, 0.95, 1.45), V(0, 0.2, 0)], schem: L3('Mittlere Kettenlänge und Umsatz', '平均链长与转化率', 'Mean chain length and conversion'),
  init: { typ: 'nylon', L: 0 },
  ctl: { typ: { t: 'seg', label: L3('Kunststoff', '塑料', 'Plastic'), opts: Object.keys(TYP).map(x => [x, TYP[x].n]) }, L: { t: 'sl', min: 0, max: 39, step: 1, fmt: v => v + '', label: L3('Geknüpfte Bindungen', '已形成的键', 'Bonds formed') } },
  see: s => ['l:' + s.L, 't:' + s.typ],
  ro(s) { const c = ketten(s.L); return fill(L3('Umsatz {p} % · {n} Moleküle · im Mittel {m} Bausteine pro Molekül · {w} H₂O abgespalten', '转化率 {p} % · {n} 个分子 · 平均每个分子 {m} 个单元 · 脱去 {w} 个 H₂O', 'conversion {p} % · {n} molecules · {m} units per molecule on average · {w} H₂O split off'), { p: sg(100 * s.L / NM, 1), n: c.c.length, m: sg(c.mean, 1), w: s.L }); },
  draw(s, g) { const A = g.axes({ x0: 0, x1: 100, y0: 0, y1: 44, xs: [0, 20, 40, 60, 80, 100], ys: [0, 10, 20, 30, 40], xl: '%', yl: 'n' }); g.tx(170, 14, TYP[s.typ].g, 9.5, 'middle', 'var(--text)', 700); if (s.hide) return; A.fn(p => (p < 99.5 ? 1 / (1 - p / 100) : NaN), COL.blue, 2.2, 0, 97.6); A.dot(100 * s.L / NM, ketten(s.L).mean, COL.red, 5); },
  build(s, k) {
    const c = ketten(s.hide ? 0 : s.L), t = TYP[s.typ], W = 10, P = i => { const r = Math.floor(i / W), q = r % 2 ? W - 1 - (i % W) : i % W; return V(-0.5 + q * 0.095, 0.06, -0.22 + r * 0.14); }; k.box(1.5, 0.02, 0.72, 0x59636b, 0.1, 0.01, 0);
    for (let i = 0; i < NM; i++) { const p = P(i); if (i % 2) k.ball(0.03, t.cb, p.x, p.y, p.z); else k.box(0.05, 0.05, 0.05, t.ca, p.x, p.y, p.z); if (i < NM - 1 && c.on.has(i)) k.rod(p, P(i + 1), 0.011, k.mat(0xf0d24a)); }
    k.label(V(P(0).x, 0.09, P(0).z), T(t.a)); k.label(V(P(1).x + 0.02, 0.13, P(1).z), T(t.b)); const X = 0.68, h = 0.4; k.add(new THREE.CylinderGeometry(0.075, 0.075, h, 32, 1, true), k.glass(0xdcecf2, 0.35), X, 0.02 + h / 2, 0); const n = s.hide ? 0 : s.L; for (let i = 0; i < n; i++) { const a = (i % 6) * 1.047 + Math.floor(i / 6) * 0.5; k.ball(0.021, 0x5aa8d8, X + 0.045 * Math.cos(a), 0.045 + Math.floor(i / 6) * 0.045, 0.045 * Math.sin(a)); } k.label(V(X, h + 0.02, 0), (s.hide ? '' : n + ' ') + 'H₂O');
  }
};

/* ---------- azo dyes ---------- */
export const LAM = { 'h:h': 318, 'h:no2': 332, 'oh:h': 347, 'oh:no2': 386, 'nme2:h': 408, 'nme2:no2': 478 };
const HEX = { 'h:h': 0xf6dca0, 'h:no2': 0xf6d690, 'oh:h': 0xf5da6a, 'oh:no2': 0xf3cf33, 'nme2:h': 0xf2b01c, 'nme2:no2': 0xc62d1c }, FN = { 'h:h': L3('blass gelborange', '淡橙黄色', 'pale yellow-orange'), 'h:no2': L3('blass gelborange', '淡橙黄色', 'pale yellow-orange'), 'oh:h': L3('gelb', '黄色', 'yellow'), 'oh:no2': L3('gelb', '黄色', 'yellow'), 'nme2:h': L3('kräftig gelb', '鲜黄色', 'strong yellow'), 'nme2:no2': L3('rot', '红色', 'red') };
const modeAzo = {
  cam: [V(0.2, 0.7, 1.5), V(0.04, 0.32, 0)], schem: L3('Absorption: Welches Licht wird verschluckt?', '吸收：哪种光被吸收？', 'Absorption: which light is swallowed?'),
  init: { kuppl: false, don: 'h', akz: 'h' },
  ctl: {
    kuppl: { t: 'tog', label: L3('Beide Teile kuppeln', '把两部分偶联起来', 'Couple the two parts') },
    don: { t: 'seg', label: L3('Gruppe rechts (schiebt Elektronen)', '右边的基团（推电子）', 'Group on the right (pushes electrons)'), opts: [['h', '–H'], ['oh', '–OH'], ['nme2', '–N(CH₃)₂']] },
    akz: { t: 'seg', label: L3('Gruppe links (zieht Elektronen)', '左边的基团（拉电子）', 'Group on the left (pulls electrons)'), opts: [['h', '–H'], ['no2', '–NO₂']] }
  },
  see: s => (s.kuppl ? [`d:${s.don}:${s.akz}`] : []),
  ro(s) { const q = s.don + ':' + s.akz; return s.kuppl ? fill(L3('Azofarbstoff · stärkste Absorption bei {l} nm · Farbe: {f}', '偶氮染料 · 最强吸收在 {l} nm · 颜色：{f}', 'azo dye · strongest absorption at {l} nm · colour: {f}'), { l: LAM[q], f: T(FN[q]) }) : T(L3('Zwei getrennte Moleküle · Absorption nur im UV · farblos', '两个分开的分子 · 只吸收紫外光 · 无色', 'Two separate molecules · absorption only in the UV · colourless')); },
  draw(s, g) {
    const A = g.axes({ x0: 250, x1: 700, y0: 0, y1: 1.15, xs: [300, 400, 500, 600, 700], ys: [], xl: 'nm' }), rb = [[400, '#6a3fb5'], [440, '#3a5fd0'], [490, '#2f9fb5'], [520, '#3fa050'], [570, '#d8c92e'], [590, '#e8912a'], [630, '#cc3a2a']]; rb.forEach(([a, c], i) => { const e = i + 1 < rb.length ? rb[i + 1][0] : 700; g.rect(A.X(a), A.Y(0) - 10, A.X(e) - A.X(a), 10, 'fill:' + c); }); g.tx(A.X(325), A.Y(0) - 3, 'UV', 9, 'middle', 'var(--muted)', 700);
    if (s.hide) return; const l = s.kuppl ? LAM[s.don + ':' + s.akz] : 270; A.fn(x => Math.exp(-(((x - l) / 42) ** 2)), COL.red, 2.4, 250, 700); if (s.kuppl) g.tx(Math.min(300, A.X(l)), 14, l + ' nm', 10, 'middle', COL.red, 700);
  },
  build(s, k) {
    const y = 0.46, on = s.kuppl, x1 = -0.27, x2 = on ? 0.27 : 0.4, r = 0.095, C = 0x3a3f44, bo = k.mat(0x9aa3a9);
    const ring = (cx, cy, dir, sub) => { const p = []; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; p.push(V(cx + r * Math.cos(a), cy + r * Math.sin(a), 0)); } p.forEach((q, i) => { k.ball(0.024, C, q.x, q.y, q.z); k.rod(q, p[(i + 1) % 6], 0.008, bo); if (i !== 0 && i !== 3) { const a = i * Math.PI / 3, h = V(cx + (r + 0.05) * Math.cos(a), cy + (r + 0.05) * Math.sin(a), 0); k.rod(q, h, 0.005, bo); k.ball(0.014, 0xf1f1ee, h.x, h.y, 0); } }); const tor = k.add(new THREE.TorusGeometry(r * 0.55, 0.007, 10, 40), k.mat(0x2f6fae), cx, cy, 0); return p; };
    const yb = on ? y : 0.36, p1 = ring(x1, y, 1), p2 = ring(x2, on ? y : yb, -1), atom = (a, b, rad, c) => { k.rod(a, b, 0.008, bo); k.ball(rad, c, b.x, b.y, b.z); return b; };
    if (on) { const n1 = V(-0.055, y + 0.035, 0), n2 = V(0.055, y - 0.035, 0); k.rod(p1[0], n1, 0.008, bo); k.rod(p2[3], n2, 0.008, bo); k.rod(n1.clone().add(V(0.003, 0.012, 0)), n2.clone().add(V(0.003, 0.012, 0)), 0.006, bo); k.rod(n1.clone().add(V(-0.003, -0.012, 0)), n2.clone().add(V(-0.003, -0.012, 0)), 0.006, bo); k.ball(0.029, 0x3a63b8, n1.x, n1.y, 0); k.ball(0.029, 0x3a63b8, n2.x, n2.y, 0); k.label(V(0, y + 0.06, 0), 'N=N'); }
    else { const a = atom(p1[0], V(p1[0].x + 0.085, y, 0), 0.029, 0x3a63b8), b = V(a.x + 0.075, y, 0); [-1, 0, 1].forEach(q => k.rod(V(a.x, y + q * 0.013, 0), V(b.x, y + q * 0.013, 0), 0.004, bo)); k.ball(0.029, 0x3a63b8, b.x, y, 0); k.label(V(a.x + 0.03, y + 0.04, 0), 'N₂⁺'); atom(p2[3], V(p2[3].x - 0.05, yb, 0), 0.014, 0xf1f1ee); }
    const e2 = p2[0], e1 = p1[3]; if (s.don === 'h') atom(e2, V(e2.x + 0.05, e2.y, 0), 0.014, 0xf1f1ee); if (s.don === 'oh') { const o = atom(e2, V(e2.x + 0.075, e2.y, 0), 0.028, 0xc8372d); atom(o, V(o.x + 0.035, o.y + 0.04, 0), 0.014, 0xf1f1ee); k.label(V(o.x, o.y + 0.05, 0), '–OH'); } if (s.don === 'nme2') { const n = atom(e2, V(e2.x + 0.08, e2.y, 0), 0.029, 0x3a63b8); [1, -1].forEach(q => atom(n, V(n.x + 0.05, n.y + q * 0.07, 0), 0.03, C)); k.label(V(n.x + 0.03, n.y + 0.1, 0), '–N(CH₃)₂'); }
    if (s.akz === 'h') atom(e1, V(e1.x - 0.05, e1.y, 0), 0.014, 0xf1f1ee); else { const n = atom(e1, V(e1.x - 0.08, e1.y, 0), 0.029, 0x3a63b8); [1, -1].forEach(q => atom(n, V(n.x - 0.05, n.y + q * 0.06, 0), 0.028, 0xc8372d)); k.label(V(n.x - 0.02, n.y + 0.09, 0), '–NO₂'); }
    const bx = 0.04; k.add(new THREE.CylinderGeometry(0.1, 0.1, 0.2, 36, 1, true), k.glass(0xdcecf2, 0.35), bx, 0.11, 0.22); const col = s.hide ? 0xe8eef0 : on ? HEX[s.don + ':' + s.akz] : 0xeef4f6; k.cyl(0.096, 0.13, new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: on && !s.hide ? 0.92 : 0.45, roughness: 0.25 }), bx, 0.075, 0.22, 36);
  }
};

window.Sims = window.Sims || {};
window.Sims.kunststoff3d = makeSim({ netz: modeNetz, abbau: modeAbbau, kette: modeKette, azo: modeAzo });
