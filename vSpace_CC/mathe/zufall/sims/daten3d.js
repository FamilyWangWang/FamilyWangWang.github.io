/* Statistics – lessons P-C08, P-C09, P-D10, P-D11, built on mathe/idee/sims/kit3d.js (ES module).
   init.mode:
   'histo'  P-C08 40 journeys to school (minutes): keys w 1|2|5|10|20, zus (merge 30–60, only for w = 10), hoehe 'anz'|'dichte' (children per 10 min); seen 'w:<w>' 'z:<hoehe>'
   'fisch'  P-C09 pond with N = 250 fish, M marked, samples of n (hypergeometric, fixed random sequence): keys M 20|40|80, n 25|50|100, neu (button), offen; probe = number of samples;
            seen 'f:<M>:<n>:<probe>' 'offen'
   'konf'   P-D10 40 polls of n people, true share p = 0.4, interval h ± c·√(h(1−h)/n): keys n 100|400|1600, z 90|95|99, viele (all 40), neu (button), offen (show p); seen 'k:<n>:<z>' 'viele' 'offen' 'b:<n>:<z>:<block>'
   'stetig' P-D11 density on [0, 10]: d 'gleich' (1/10) | 'drei' (x/50); keys a, b 0…10 (0.5), mitte; seen 'i:<d>:<a>:<b>' 'mitte:<d>'
   Registers window.Sims.daten3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../idee/sims/kit3d.js';
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const memo = f => { const c = {}; return (...a) => { const k = a.join('|'); return k in c ? c[k] : (c[k] = f(...a)); }; };

/* ---------- histogram ---------- */
export const WEGE = [3, 4, 6, 7, 7, 8, 8, 9, 9, 9, 11, 11, 12, 12, 13, 14, 16, 17, 21, 22, 23, 24, 24, 26, 26, 27, 27, 28, 28, 29, 29, 31, 32, 33, 34, 36, 38, 42, 47, 55];
const classes = s => {
  const out = [], zus = s.zus && s.w === 10; for (let a = 0; a < 60; a += s.w) { if (zus && a >= 30) break; out.push([a, a + s.w]); } if (zus) out.push([30, 60]);
  return out.map(([a, b]) => { const c = WEGE.filter(x => x >= a && x < b).length; return { a, b, c, h: s.hoehe === 'dichte' ? c * 10 / (b - a) : c }; });
};
const HX = m => (m - 30) * 0.0205, HS = 0.03;
const modeHisto = {
  cam: [V(0.3, 0.72, 1.75), V(0, 0.27, 0)], schem: L3('Histogramm', '直方图', 'Histogram'),
  init: { w: 10, zus: false, hoehe: 'anz' },
  ctl: {
    w: { t: 'seg', label: L3('Klassenbreite in Minuten', '组距（分钟）', 'Class width in minutes'), opts: [[1, '1'], [2, '2'], [5, '5'], [10, '10'], [20, '20']] },
    zus: { t: 'tog', label: L3('30 bis 60 Minuten zu einer Klasse zusammenfassen', '把 30 至 60 分钟合并成一组', 'Merge 30 to 60 minutes into one class'), vis: s => s.w === 10 },
    hoehe: { t: 'seg', label: L3('Höhe der Säule', '柱子的高度', 'Height of the bar'), opts: [['anz', L3('Anzahl', '人数', 'number')], ['dichte', L3('Kinder je 10 Minuten', '每 10 分钟的人数', 'children per 10 minutes')]] }
  },
  see: s => ['w:' + s.w, ...(s.zus && s.w === 10 ? ['z:' + s.hoehe] : [])],
  ro(s) {
    const c = classes(s), m = c.reduce((p, q) => (q.h > p.h ? q : p)), top = c.filter(q => q.h === m.h).length, L = c[c.length - 1];
    if (s.zus && s.w === 10) return fill(L3('Klasse 30 bis unter 60 Minuten: {c} Kinder · Säulenhöhe {h}', '30 至不到 60 分钟这一组：{c} 人 · 柱高 {h}', 'class 30 to under 60 minutes: {c} children · bar height {h}'), { c: L.c, h: nz(L.h) });
    return fill(L3('{k} Klassen · höchste Säule: ', '{k} 组 · 最高的柱子：', '{k} classes · highest bar: '), { k: c.length }) + (top > 1 ? fill(L3('{t} Säulen gleich hoch, je {c} Kinder', '{t} 根一样高，各 {c} 人', '{t} bars equally high, {c} children each'), { t: top, c: m.c }) : fill(L3('{a} bis unter {b} Minuten mit {c} Kindern', '{a} 至不到 {b} 分钟，{c} 人', '{a} to under {b} minutes with {c} children'), m));
  },
  draw(s, g) {
    const d = s.hoehe === 'dichte', y1 = d && s.w < 10 ? 30 : 20, A = g.axes({ x0: 0, x1: 60, y0: 0, y1, xs: [0, 10, 20, 30, 40, 50, 60], ys: y1 === 30 ? [0, 10, 20, 30] : [0, 5, 10, 15, 20], xl: 'min', yl: T(d ? L3('je 10 min', '每 10 分钟', 'per 10 min') : L3('Kinder', '人数', 'children')) });
    if (s.hide) { WEGE.forEach((x, i) => A.dot(x + 0.5, 0.6 + 1.2 * WEGE.slice(0, i).filter(y => y === x).length, COL.gold, 2)); return; }
    classes(s).forEach(c => c.c && g.rect(A.X(c.a), A.Y(c.h), A.X(c.b) - A.X(c.a), A.Y(0) - A.Y(c.h), 'fill:#2f6fae;opacity:.75;stroke:var(--bg,#fff);stroke-width:1'));
  },
  build(s, k) {
    k.box(1.36, 0.02, 0.46, 0x9b7a53, 0, 0.01, 0.02);
    [0, 10, 20, 30, 40, 50, 60].forEach(m => { k.box(0.004, 0.004, 0.36, 0x26323a, HX(m), 0.021, 0.02); k.label(V(HX(m), -0.01, 0.27), m + ''); });
    WEGE.forEach((x, i) => k.ball(0.0135, 0xd8842a, HX(x + 0.5), 0.034 + 0.027 * WEGE.slice(0, i).filter(y => y === x).length, 0.16));
    if (s.hide) return;
    classes(s).forEach((c, i) => { if (!c.c) return; const w = (c.b - c.a) * 0.0205; k.box(w - 0.003, c.h * HS, 0.14, s.zus && s.w === 10 && c.a === 30 ? 0x2e8a6e : i % 2 ? 0x2f6fae : 0x4a86c0, HX((c.a + c.b) / 2), 0.02 + c.h * HS / 2, -0.06); if (s.w >= 5) k.label(V(HX((c.a + c.b) / 2), c.h * HS + 0.02, -0.06), nz(c.h)); });
  }
};

/* ---------- mark and recapture ---------- */
export const NF = 250;
export const fang = memo((M, n, i) => { const r = rng(1009 * i + 7 * M + n), a = Array.from({ length: NF }, (_, j) => j); let m = 0; const seq = []; for (let j = 0; j < n; j++) { const q = j + Math.floor(r() * (NF - j)); [a[j], a[q]] = [a[q], a[j]]; seq.push(a[j] < M); if (a[j] < M) m++; } return { r: m, seq }; });
const est = (M, n, r) => (r ? M * n / r : Infinity);
const POND = (() => { const r = rng(5), p = []; for (let i = 0; i < NF; i++) { const q = Math.sqrt(r()) * 0.93, f = r() * 6.283; p.push([q * Math.cos(f) * 0.62, 0.035 + r() * 0.1, q * Math.sin(f) * 0.34, r() * 6.283]); } return p; })();
const fish = (k, x, y, z, rot, sc, col) => { const G = new THREE.Group(), m = k.mat(col), b = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), m); b.scale.set(1.6, 0.75, 0.55); const t = new THREE.Mesh(new THREE.ConeGeometry(0.007, 0.012, 6), m); t.rotation.z = -Math.PI / 2; t.position.x = -0.02; G.add(b, t); G.position.set(x, y, z); G.rotation.y = rot; G.scale.setScalar(sc); k.dyn.add(G); };
const modeFisch = {
  cam: [V(0.2, 1.05, 1.55), V(0, 0.04, 0.12)], schem: L3('Schätzwerte für N', 'N 的估计值', 'Estimates of N'),
  init: { M: 40, n: 50, probe: 0, offen: false },
  ctl: {
    M: { t: 'seg', label: L3('Markierte Fische M', '做标记的鱼 M', 'Marked fish M'), opts: [[20, '20'], [40, '40'], [80, '80']], on: s => { s.probe = 0; } },
    n: { t: 'seg', label: L3('Größe des zweiten Fangs n', '第二次捕捞的数量 n', 'Size of the second catch n'), opts: [[25, '25'], [50, '50'], [100, '100']], on: s => { s.probe = 0; } },
    neu: { t: 'btn', label: L3('Neuer Fang', '再捞一次', 'New catch') },
    offen: { t: 'tog', label: L3('Wasser klar machen und alle zählen', '把水变清，全部数一遍', 'Clear the water and count all') }
  },
  act: { neu(s) { s.probe = s.probe >= 60 ? 1 : s.probe + 1; } },
  see: s => [`f:${s.M}:${s.n}:${s.probe}`, ...(s.offen ? ['offen'] : [])],
  ro(s) {
    const tail = s.offen ? fill(L3(' · Im Teich sind wirklich {N} Fische', ' · 池塘里实际有 {N} 条鱼', ' · there are really {N} fish in the pond'), { N: NF }) : '';
    if (!s.probe) return fill(L3('{M} Fische sind markiert und schwimmen wieder im Teich. Noch kein zweiter Fang.', '{M} 条鱼做了标记，已放回池塘。还没有第二次捕捞。', '{M} fish are marked and back in the pond. No second catch yet.'), s) + tail;
    const r = fang(s.M, s.n, s.probe).r, all = Array.from({ length: s.probe }, (_, i) => est(s.M, s.n, fang(s.M, s.n, i + 1).r)).filter(isFinite);
    return fill(L3('Fang {i}: {r} von {n} markiert · N ≈ {M} · {n} : {r} = {e}', '第 {i} 次：{n} 条中 {r} 条有标记 · N ≈ {M} · {n} ÷ {r} = {e}', 'catch {i}: {r} of {n} marked · N ≈ {M} · {n} ÷ {r} = {e}'), { i: s.probe, r, n: s.n, M: s.M, e: r ? sg(est(s.M, s.n, r)) : '–' })
      + (s.probe > 1 ? fill(L3(' · bisher zwischen {a} und {b}', ' · 到目前在 {a} 和 {b} 之间', ' · so far between {a} and {b}'), { a: sg(Math.min(...all)), b: sg(Math.max(...all)) }) : '') + tail;
  },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 700, y0: 0, y1: 10, xs: [0, 100, 200, 300, 400, 500, 600, 700], ys: [], xl: 'N' }), cnt = {};
    if (s.hide) return;
    if (s.offen) { A.seg(NF, 0, NF, 9.4, 'stroke:#2e8a6e;stroke-width:2'); g.tx(A.X(NF) + 4, 20, 'N = 250', 9, 'start', COL.green, 700); }
    for (let i = 1; i <= s.probe; i++) { const e = est(s.M, s.n, fang(s.M, s.n, i).r), q = Math.round(e / 14); if (!isFinite(e) || e > 700) continue; cnt[q] = (cnt[q] || 0) + 1; if (cnt[q] <= 12) A.dot(e, 0.15 + 0.75 * cnt[q], i === s.probe ? COL.red : COL.blue, 3.2); }
  },
  build(s, k) {
    const E = (rx, rz, h, m, y) => { const o = k.cyl(1, h, m, 0, y, -0.12, 56); o.scale.set(rx, 1, rz); return o; };
    E(0.7, 0.42, 0.03, 0x86a86a, 0.0); E(0.64, 0.36, 0.02, 0x4a4030, 0.012);
    if (s.offen) { POND.forEach((p, i) => fish(k, p[0], p[1], p[2] - 0.12, p[3], 1, i < s.M ? 0xd6402a : 0x9aa6ad)); E(0.64, 0.36, 0.14, k.glass(0x6fc0dc, 0.22), 0.08); } else { E(0.64, 0.36, 0.13, k.mat(0x4d7d6a, { roughness: 0.3 }), 0.08); k.label(V(0, 0.17, -0.12), 'N = ?'); }
    const z0 = 0.5; k.box(1.12, 0.012, 0.3, 0xe9eef0, 0, 0.006, z0); [[-0.56, 0, 0.012, 0.3], [0.56, 0, 0.012, 0.3], [0, -0.15, 1.13, 0.012], [0, 0.15, 1.13, 0.012]].forEach(([x, z, w, d]) => k.box(w, 0.04, d, 0x7b8a94, x, 0.02, z0 + z));
    if (s.hide || !s.probe) return; const q = fang(s.M, s.n, s.probe).seq, col = 20;
    q.forEach((m, i) => fish(k, -0.515 + (i % col) * 0.054, 0.024, z0 - 0.11 + Math.floor(i / col) * 0.055, 0.2 * ((i * 7) % 5 - 2), 1.05, m ? 0xd6402a : 0x9aa6ad));
  }
};

/* ---------- confidence intervals ---------- */
export const CZ = { 90: 1.645, 95: 1.96, 99: 2.576 }, PT = 0.4;
export const umfrage = memo((n, z, b) => Array.from({ length: 40 }, (_, i) => { const r = rng(7919 * b + 131 * i + n + 3); let c = 0; for (let j = 0; j < n; j++) if (r() < PT) c++; const h = c / n, e = CZ[z] * Math.sqrt(h * (1 - h) / n); return { h, e, ok: Math.abs(h - PT) <= e }; }));
const KX = p => (p - 0.4) * 2.6;
const modeKonf = {
  cam: [V(0.35, 0.72, 1.75), V(0, 0.42, 0)], schem: L3('Halbe Breite des Intervalls', '区间宽度的一半', 'Half the width of the interval'),
  init: { n: 100, z: 95, viele: false, block: 0, offen: false },
  ctl: {
    n: { t: 'seg', label: L3('Befragte pro Umfrage n', '每次调查的人数 n', 'People asked per poll n'), opts: [[100, '100'], [400, '400'], [1600, L3('1600', '1600', '1600')]], on: s => { s.block = 0; } },
    z: { t: 'seg', label: L3('Sicherheit', '置信水平', 'Confidence level'), opts: [[90, '90 %'], [95, '95 %'], [99, '99 %']], on: s => { s.block = 0; } },
    viele: { t: 'tog', label: L3('40 Umfragen nebeneinander', '并列显示 40 次调查', '40 polls side by side') },
    neu: { t: 'btn', label: L3('Neu befragen', '重新调查', 'Ask again') },
    offen: { t: 'tog', label: L3('Wahren Anteil p zeigen', '显示真实比例 p', 'Show the true share p') }
  },
  act: { neu(s) { s.block = (s.block + 1) % 30; } },
  see: s => [`k:${s.n}:${s.z}`, `b:${s.n}:${s.z}:${s.block}`, ...(s.viele ? ['viele'] : []), ...(s.offen ? ['offen'] : [])],
  ro(s) {
    const u = umfrage(s.n, s.z, s.block);
    if (!s.viele) return fill(L3('{c} von {n} sagen Ja: h = {h} · {z}-%-Intervall von {a} bis {b}', '{n} 人中 {c} 人说“是”：h = {h} · {z} % 区间从 {a} 到 {b}', '{c} of {n} say yes: h = {h} · {z} % interval from {a} to {b}'), { c: Math.round(u[0].h * s.n), n: s.n, h: sg(u[0].h, 3), z: s.z, a: sg(u[0].h - u[0].e, 3), b: sg(u[0].h + u[0].e, 3) }) + (s.offen ? ' · p = ' + sg(PT, 1) : '');
    let miss = 0; for (let b = 0; b <= s.block; b++) miss += umfrage(s.n, s.z, b).filter(q => !q.ok).length; const all = 40 * (s.block + 1);
    return fill(L3('40 Umfragen mit je {n} Personen · Intervalle etwa h ± {e}', '40 次调查，每次 {n} 人 · 区间约为 h ± {e}', '40 polls of {n} people each · intervals about h ± {e}'), { n: s.n, e: sg(CZ[s.z] * Math.sqrt(0.24 / s.n), 3) })
      + (s.offen ? fill(L3(' · hier verfehlen {m} das wahre p · bisher {q} von {a}, das sind {r} %', ' · 这里有 {m} 个没包含真实的 p · 到目前 {a} 个中有 {q} 个，占 {r} %', ' · here {m} miss the true p · so far {q} of {a}, that is {r} %'), { m: u.filter(q => !q.ok).length, q: miss, a: all, r: sg(miss / all * 100, 1) }) : '');
  },
  draw(s, g) {
    const c = s.hide ? CZ[95] : CZ[s.z], f = n => c * Math.sqrt(0.24 / n), A = g.axes({ x0: 0, x1: 1700, y0: 0, y1: 0.16, xs: [0, 100, 400, 900, 1600], ys: [0, 0.05, 0.1, 0.15], xl: 'n' });
    if (s.hide) return; A.fn(f, COL.blue, 2.2, 18, 1700); A.dot(s.n, f(s.n), COL.red, 4); A.txt(s.n, f(s.n), '± ' + sg(f(s.n), 3), COL.red);
  },
  build(s, k) {
    k.box(1.2, 0.02, 0.4, 0x9b7a53, 0, 0.01, 0); [0.2, 0.3, 0.4, 0.5, 0.6].forEach(p => { k.rod(V(KX(p), 0.02, -0.12), V(KX(p), 0.95, -0.12), 0.002, k.mat(0xb7bcbf)); k.label(V(KX(p), -0.01, 0.2), sg(p, 1)); });
    if (s.hide) return; const u = umfrage(s.n, s.z, s.block);
    if (s.offen) k.add(new THREE.BoxGeometry(0.005, 0.94, 0.3), k.glass(0x2e8a6e, 0.4), KX(PT), 0.49, 0);
    const one = (q, y, r) => { const c = !s.offen ? 0x2f6fae : q.ok ? 0x2f6fae : 0xc44832, a = V(KX(q.h - q.e), y, 0), b = V(KX(q.h + q.e), y, 0); k.rod(a, b, r, k.mat(c)); k.ball(r * 2, 0xd8a23a, KX(q.h), y, 0); [a, b].forEach(p => k.box(0.004, r * 6, 0.02, c, p.x, y, 0)); };
    if (s.viele) u.forEach((q, i) => one(q, 0.06 + i * 0.022, 0.0042)); else one(u[0], 0.45, 0.012);
  }
};

/* ---------- continuous random variables ---------- */
const DF = { gleich: { f: () => 0.1, F: x => x / 10, E: 5 }, drei: { f: x => x / 50, F: x => x * x / 100, E: 20 / 3 } };
const SX = x => (x - 5) * 0.115, SY = y => 0.05 + y * 3.4, sP = (x, y) => V(SX(x), SY(y), 0);
const modeStetig = {
  cam: [V(0.35, 0.72, 1.75), V(0, 0.25, 0)], schem: L3('Dichte f(x)', '密度 f(x)', 'Density f(x)'),
  init: { d: 'gleich', a: 0, b: 10, mitte: false },
  ctl: {
    d: { t: 'seg', label: L3('Zufallsgröße', '随机变量', 'Random variable'), opts: [['gleich', L3('Warten auf den Bus', '等车', 'waiting for the bus')], ['drei', L3('bis beide Freunde da sind', '直到两位朋友都到', 'until both friends are there')]] },
    a: { t: 'sl', min: 0, max: 10, step: 0.5, fmt: v => nz(v, 1) + ' min', label: L3('von a', '从 a', 'from a'), on: s => { if (s.b < s.a) s.b = s.a; } },
    b: { t: 'sl', min: 0, max: 10, step: 0.5, fmt: v => nz(v, 1) + ' min', label: L3('bis b', '到 b', 'to b'), on: s => { if (s.a > s.b) s.a = s.b; } },
    mitte: { t: 'tog', label: L3('Erwartungswert als Stützpunkt', '用支点表示期望', 'Expected value as support') }
  },
  see: s => [`i:${s.d}:${s.a}:${s.b}`, ...(s.mitte ? ['mitte:' + s.d] : [])],
  ro: s => fill(L3('P({a} ≤ X ≤ {b}) = Fläche = {p}', 'P({a} ≤ X ≤ {b}) = 面积 = {p}', 'P({a} ≤ X ≤ {b}) = area = {p}'), { a: nz(s.a, 1), b: nz(s.b, 1), p: nz(DF[s.d].F(s.b) - DF[s.d].F(s.a), 4) }) + (s.mitte ? fill(L3(' · Erwartungswert {e} min', ' · 期望 {e} 分钟', ' · expected value {e} min'), { e: nz(DF[s.d].E, 2) }) : ''),
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 10, y0: 0, y1: 0.22, xs: [0, 2, 4, 6, 8, 10], ys: [0, 0.05, 0.1, 0.15, 0.2], xl: 'x in min', yl: 'f(x)' }), f = DF[s.d].f;
    if (!s.hide) A.area(() => 0, f, s.a, s.b, 'fill:#2f6fae;opacity:.45'); A.fn(f, COL.blue, 2.4); if (!s.hide) [s.a, s.b].forEach(x => A.seg(x, 0, x, f(x), 'stroke:#c44832;stroke-width:1.6')); if (s.mitte && !s.hide) A.dot(DF[s.d].E, 0, COL.green, 4);
  },
  build(s, k) {
    const f = DF[s.d].f; k.box(1.4, 0.02, 0.62, 0x9cbf7a, 0, 0.01, 0); k.box(1.4, 0.006, 0.17, 0x5a6066, 0, 0.022, 0.2); for (let x = 0; x < 10; x++) k.box(0.04, 0.002, 0.008, 0xf2f2ee, SX(x + 0.5), 0.0265, 0.2);
    k.slab(f, () => 0, 0, 10, sP, -0.16, -0.02, k.glass(0x9dbdd8, 0.4));
    if (!s.hide && s.b > s.a) k.slab(f, () => 0, s.a, s.b, sP, -0.158, -0.018, k.mat(0x2f6fae)); if (!s.hide && s.a === s.b && f(s.a)) k.box(0.002, f(s.a) * 3.4, 0.142, 0xc44832, SX(s.a), 0.05 + f(s.a) * 1.7, -0.088);
    [0, 2, 4, 6, 8, 10].forEach(x => k.label(V(SX(x), -0.01, 0.33), x + ''));
    k.rod(V(SX(0) - 0.07, 0.02, 0.06), V(SX(0) - 0.07, 0.26, 0.06), 0.005, k.mat(0x6d757c)); const sign = k.cyl(0.032, 0.006, 0xe0b52e, SX(0) - 0.07, 0.27, 0.06); sign.rotation.x = Math.PI / 2; k.label(V(SX(0) - 0.07, 0.235, 0.1), 'H');
    const bx = s.hide ? 0 : s.b, X = SX(bx);
    if (s.d === 'drei') [[-0.03, 0x2e8a6e], [0.03, 0xd06a2c]].forEach(([d, c]) => { k.add(new THREE.CapsuleGeometry(0.016, 0.05, 6, 12), k.mat(c), X + d, 0.066, 0.2); k.ball(0.016, 0xf0c8a0, X + d, 0.122, 0.2); });
    else { k.box(0.17, 0.075, 0.075, 0xc44832, X, 0.078, 0.2); k.box(0.15, 0.028, 0.078, 0xbfe0ee, X, 0.09, 0.2); [-0.05, 0.05].forEach(d => { const w = k.cyl(0.017, 0.085, 0x26282a, X + d, 0.042, 0.2); w.rotation.x = Math.PI / 2; }); }
    if (s.mitte && !s.hide) k.add(new THREE.ConeGeometry(0.03, 0.05, 4), k.mat(0x2e8a6e), SX(DF[s.d].E), 0.045, 0.02);
  }
};

window.Sims = window.Sims || {};
window.Sims.daten3d = makeSim({ histo: modeHisto, fisch: modeFisch, konf: modeKonf, stetig: modeStetig });
