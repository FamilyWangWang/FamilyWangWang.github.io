/* Copying DNA – lesson L-D07, built on mathe/idee/sims/kit3d.js and bio.js (ES module).
   teil 'gabel': the fork opens n·500 base pairs, n 0…12 (bacteria, model); leading strand in one piece, lagging strand in pieces of 1500: floor(n/3)
                 lig = ligase joins the finished pieces                                        seen 'n:<n>', 'lig' (n = 12 and lig)
   teil 'mess':  Meselson and Stahl: cells grown in heavy nitrogen, then g 0…4 divisions in light nitrogen
                 share of double strands: g = 0 heavy 100 %; g ≥ 1 half-heavy 2/2^g, the rest light       seen 'g:<g>'
   Registers window.Sims.replik3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { helix, eiweiss } from './bio.js';
export const baender = g => (g === 0 ? [100, 0, 0] : [0, 200 / 2 ** g, 100 - 200 / 2 ** g]); export const stuecke = n => Math.floor(n / 3); const ga = s => s.teil === 'gabel', OLD = 0x3a5f9a, NEU = 0xe0a21e, SCHWER = 0x6a3f93, LEICHT = 0x74c476;
const NB = [L3('schwer', '重', 'heavy'), L3('halb schwer', '半重', 'half-heavy'), L3('leicht', '轻', 'light')];
const modell = {
  cam: [V(0.15, 0.85, 1.75), V(0, 0.44, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'gabel', n: 0, lig: false, g: 0 },
  ctl: {
    n: { t: 'sl', min: 0, max: 12, step: 1, fmt: v => I(v * 500), label: L3('Geöffnete Basenpaare', '已打开的碱基对', 'Opened base pairs'), vis: ga },
    lig: { t: 'tog', label: L3('Ligase: Stücke verbinden', '连接酶：把片段接起来', 'Ligase: join the pieces'), vis: ga },
    g: { t: 'sl', min: 0, max: 4, step: 1, label: L3('Teilungen in leichter Nahrung', '在轻培养液中的分裂次数', 'Divisions in light food'), vis: s => !ga(s) }
  },
  see: s => (s.hide ? [] : ga(s) ? ['n:' + s.n, ...(s.lig && s.n === 12 ? ['lig'] : [])] : ['g:' + s.g]),
  ro: s => { if (ga(s)) { const k = stuecke(s.n); return s.n === 0 ? T(L3('Die Gabel ist noch geschlossen.', '复制叉还没有打开。', 'The fork is still closed.')) : fill(L3('oben: 1 durchgehender Strang · unten: {k} fertige Stücke{l}', '上方：1 条连续的链 · 下方：{k} 个完成的片段{l}', 'top: 1 continuous strand · bottom: {k} finished pieces{l}'), { k, l: s.lig && k ? T(L3(', verbunden', '，已接好', ', joined')) : '' }); } const b = baender(s.g), t = b.map((x, i) => (x ? T(NB[i]) + ' ' + nz(x, 1) + ' %' : '')).filter(x => x); return t.join(' · '); },
  draw(s, g) {
    if (ga(s)) { const n = s.hide ? 0 : s.n, X = q => 30 + q * 23, xf = X(n); g.tx(170, 14, T(L3('Die Gabel wandert nach rechts', '复制叉向右移动', 'The fork moves to the right')), 9.5, 'middle', 'var(--text)', 700); const al = 'stroke:#3a5f9a;stroke-width:3', nw = (a, b, y, l) => { g.line(a, y, b, y, 'stroke:#e0a21e;stroke-width:3.4'); const d = l ? -1 : 1, e = l ? a : b; if (Math.abs(b - a) > 8) g.poly([[e + 5 * d, y], [e - 3 * d, y - 5], [e - 3 * d, y + 5]], 'fill:#e0a21e'); };
      if (n) { g.line(30, 44, xf - 8, 44, al); g.line(xf - 8, 44, xf + 6, 90, al); g.line(30, 142, xf - 8, 142, al); g.line(xf - 8, 142, xf + 6, 98, al); nw(30, xf - 14, 56, false); for (let i = 0; i < stuecke(n); i++) { const a = X(i * 3) + 5, b = X(i * 3 + 3) - (i * 3 + 3 === n ? 14 : 4); nw(s.lig && i ? a - 10 : a, b, 130, true); if (!s.lig) g.rect(b - 7, 126.5, 8, 7, 'fill:' + COL.red); } } g.line(xf + 6, 90, 334, 90, al); g.line(xf + 6, 98, 334, 98, al);
      g.tx(16, 47, '3′', 10, 'middle', 'var(--text)', 700); g.tx(16, 146, '5′', 10, 'middle', 'var(--text)', 700); if (n > 2) { g.tx(36, 72, "5′ → 3′", 9, 'start'); if (n > 3) g.tx(36, 120, "3′ ← 5′", 9, 'start'); } if (!s.hide) g.tx(170, 172, T(L3('blau: alt · gelb: neu · rot: Startstück', '蓝：旧 · 黄：新 · 红：起始片段', 'blue: old · yellow: new · red: starter piece')), 9); return; }
    const b = baender(s.g); g.tx(170, 14, T(L3('Anteil der Doppelstränge in %', '双链的比例（%）', 'Share of the double strands in %')), 9.5, 'middle', 'var(--text)', 700); [2, 1, 0].forEach((i, j) => { const y = 32 + j * 44; g.tx(82, y + 17, T(NB[i]), 9.5, 'end', 'var(--text)', 700); g.rect(90, y, 200, 26, 'fill:var(--line);opacity:.4'); if (!s.hide) g.rect(90, y, b[i] * 2, 26, 'fill:' + ['#6a3f93', '#7f9a86', '#74c476'][i]); g.tx(s.hide ? 98 : 96 + b[i] * 2, y + 18, s.hide ? '?' : nz(b[i], 1), 11, 'start', 'var(--text)', 700); }); g.tx(170, 172, T(L3('im Röhrchen: oben leicht, unten schwer', '试管中：上面轻，下面重', 'in the tube: light at the top, heavy at the bottom')), 9);
  },
  build(s, k) {
    if (ga(s)) {
      const n = s.hide ? 0 : s.n, X = q => -0.8 + q * 0.105, xf = X(n), y = 0.44, r = 0.06, yo = 0.66, yu = 0.22, old = k.mat(OLD), neu = k.mat(NEU), st = [[0xc44832, 0x2e8a6e], [0x2e8a6e, 0xc44832], [0xd9b23a, 0x7a4fa3], [0x7a4fa3, 0xd9b23a]], paar = (x, i) => st[Math.abs(i * 7 + (i >> 1)) % 4]; k.box(1.96, 0.02, 0.6, 0x4b5a66, 0, 0.01, 0);
      helix(k, { x0: xf + 0.07, x1: 0.9, y, r, ca: OLD, cb: OLD, paar }); if (n) { const w = (xf + 0.07) / 0.36 * 6.2832, A = V(xf + 0.07, y + r * Math.cos(w), r * Math.sin(w)), B = V(xf + 0.07, y + r * Math.cos(w + 2.5), r * Math.sin(w + 2.5)), oben = A.y >= B.y ? A : B, unt = A.y >= B.y ? B : A; k.tube([V(-0.88, yo, 0), V((xf - 0.98) / 2, yo, 0), V(xf - 0.1, yo, 0), V(xf - 0.02, (yo + y) / 2 + 0.03, 0), oben], 0.013, old); k.tube([V(-0.88, yu, 0), V((xf - 0.98) / 2, yu, 0), V(xf - 0.1, yu, 0), V(xf - 0.02, (yu + y) / 2 - 0.03, 0), unt], 0.013, old);
        const stab = (x, ya, yb, i) => { const p = paar(x, i), m = (ya + yb) / 2; k.rod(V(x, ya, 0), V(x, m, 0), 0.0065, k.mat(p[0])); if (yb !== null) k.rod(V(x, m, 0), V(x, yb, 0), 0.0065, k.mat(p[1])); }, frei = (x, ya, d, i) => k.rod(V(x, ya, 0), V(x, ya + d * 0.045, 0), 0.0065, k.mat(paar(x, i)[0]));
        const ende = xf - 0.13, un = yo - 0.095, ob = yu + 0.095; if (ende > -0.86) k.arrow(V(-0.88, un, 0), V(ende, un, 0), 0.012, neu); const F = []; for (let i = 0; i < stuecke(n); i++) F.push([X(i * 3) - 0.055, X(i * 3 + 3) - 0.09 - (i * 3 + 3 === n ? 0.05 : 0)]); F.forEach(([a, b], i) => { if (s.lig) { if (i === 0) k.arrow(V(F[F.length - 1][1], ob, 0), V(a, ob, 0), 0.012, neu); } else { k.arrow(V(b, ob, 0), V(a, ob, 0), 0.012, neu); k.rod(V(b, ob, 0), V(b - 0.045, ob, 0), 0.0165, k.mat(0xd2392b)); } });
        for (let i = Math.ceil(-0.86 / 0.036); i * 0.036 < xf - 0.1; i++) { const x = i * 0.036; if (x < ende) stab(x, yo, un, i); else frei(x, yo, -1, i); if (F.some(([a, b]) => x > a && x < b) || (s.lig && F.length && x < F[F.length - 1][1])) stab(x, yu, ob, i + 3); else frei(x, yu, 1, i + 3); }
        const p1 = eiweiss(k, { x: ende, y: un + 0.01, z: 0, r: 0.07, h: 0.17, m: k.glass(0x2e8a6e, 0.5), n: 14 }); p1.rotation.z = 1.57; if (F.length && !s.lig) { const p2 = eiweiss(k, { x: F[F.length - 1][0] + 0.03, y: ob - 0.01, z: 0, r: 0.07, h: 0.17, m: k.glass(0x2e8a6e, 0.5), n: 14 }); p2.rotation.z = 1.57; } k.label(V(ende, un - 0.15, 0.05), T(L3('Polymerase', '聚合酶', 'polymerase'))); }
      const he = k.add(new THREE.TorusGeometry(0.075, 0.03, 14, 30), k.mat(0xb5703a), xf + 0.06, y, 0); he.rotation.y = 1.57; k.label(V(xf + 0.06, y + 0.11, 0), T(L3('Helicase öffnet', '解旋酶打开双链', 'helicase opens'))); return null;
    }
    // centrifuge tube with bands, beside it the double strands
    const g = s.hide ? 0 : s.g, b = baender(g), tx = -0.6; k.box(1.9, 0.02, 0.7, 0x4b5a66, 0, 0.01, 0); k.cyl(0.13, 0.62, k.glass(0xbfe0ea, 0.28), tx, 0.44, 0, 40); k.add(new THREE.SphereGeometry(0.13, 30, 16, 0, 6.2832, 1.5708, 1.5708), k.glass(0xbfe0ea, 0.28), tx, 0.13, 0); k.cyl(0.115, 0.58, k.glass(0x8fc7d8, 0.3), tx, 0.42, 0, 40); k.add(new THREE.TorusGeometry(0.13, 0.009, 10, 40), 0xe8f2f5, tx, 0.75, 0).rotation.x = 1.5708; k.cyl(0.17, 0.05, 0x7a6a55, tx, 0.045, 0, 36);
    if (!s.hide || s.g === 0) b.forEach((v, i) => { if (v) { const o = k.cyl(0.112, 0.012 + 0.035 * v / 100, k.mat([SCHWER, 0x7f9a86, LEICHT][i], { transparent: true, opacity: 0.45 + 0.5 * v / 100, emissive: [SCHWER, 0x7f9a86, LEICHT][i], emissiveIntensity: 0.25 }), tx, [0.27, 0.41, 0.55][i], 0, 40); o.renderOrder = 4; } }); [L3('schwer', '重', 'heavy'), L3('halb', '半重', 'half'), L3('leicht', '轻', 'light')].forEach((l, i) => k.label(V(tx - 0.19, [0.235, 0.375, 0.515][i], 0.05), T(l)));
    if (s.hide) { k.label(V(0.35, 0.45, 0), '?'); return null; }
    const m = 2 ** g, sp = m > 8 ? 2 : 1, z = Math.ceil(m / sp); for (let i = 0; i < m; i++) { const hyb = g === 0 ? 2 : i === 0 || i === m - 1 ? 1 : 0, c = Math.floor(i / z), q = i % z, y = 0.72 - (q + 0.5) * 0.62 / z, x0 = sp === 1 ? -0.22 : -0.3 + c * 0.6, l = sp === 1 ? 0.9 : 0.5, r = Math.min(0.055, 0.2 / z); helix(k, { x0, x1: x0 + l, y, r, wdh: 0.3, ca: hyb ? SCHWER : LEICHT, cb: hyb === 2 ? SCHWER : LEICHT, paar: () => [0xb9c2c8, 0xb9c2c8], dick: Math.max(0.006, r * 0.2) }); }
    k.label(V(0.24, 0.78, 0), T(L3('violett: schwer · grün: leicht', '紫：重 · 绿：轻', 'violet: heavy · green: light'))); return null;
  }
};
const I = v => (window.CC.I18N.num ? window.CC.I18N.num(v, 0) : v);
window.Sims = window.Sims || {};
window.Sims.replik3d = makeSim({ modell });
