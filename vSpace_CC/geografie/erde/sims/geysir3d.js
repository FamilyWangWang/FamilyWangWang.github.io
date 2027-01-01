/* Geyser – lesson X-B05, built on mathe/idee/sims/kit3d.js (ES module).
   boiling temperatures from steam tables, pressure = 1 bar air + 1 bar per 10 m of water (model)
   keys teil 'siede' (t 0 … 40 m depth) | 'kipp' (v 0 … 6 m of water pushed out; 20 m below the top the water has 131 °C) | 'takt' (l 'kurz' | 'lang'; typical waiting times of Old Faithful, NPS table 2020: 68 or 94 min)
   seen 't:<t>' · 'v:<v>' · 'l:<l>'. Registers window.Sims.geysir3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, TAB = [[1, 99.6], [1.5, 111.4], [2, 120.2], [2.4, 126.1], [2.5, 127.4], [2.6, 128.7], [2.7, 130], [2.8, 131.2], [2.9, 132.4], [3, 133.5], [4, 143.6], [5, 151.8]];
const siede = d => { const p = 1 + d / 10; for (let i = 1; i < TAB.length; i++) if (p <= TAB[i][0] + 1e-9) { const [a, A] = TAB[i - 1], [b, B] = TAB[i]; return A + (B - A) * (p - a) / (b - a); } return 152; }, HEISS = 131, WART = { kurz: 68, lang: 94 }, zuf = (i, a) => { const x = Math.sin(i * 127.1 + a * 311.7) * 43758.5453; return x - Math.floor(x); };
const modell = {
  cam: [V(0.5, 1.15, 3.1), V(0, 0.78, 0)], schem: s => (s.teil === 'takt' ? L3('Wartezeit bis zum nächsten Ausbruch', '到下一次喷发要等多久', 'Waiting time until the next eruption') : L3('Siedetemperatur in der Tiefe', '不同深度的沸点', 'Boiling temperature at depth')), init: { teil: 'siede', t: 0, v: 0, l: 'kurz' },
  ctl: {
    t: { t: 'sl', min: 0, max: 40, step: 10, fmt: v => nz(v) + ' m', label: L3('Tiefe unter Wasser', '水下深度', 'Depth under water'), vis: w('siede') },
    v: { t: 'sl', min: 0, max: 6, step: 1, fmt: v => nz(v) + ' m', label: L3('Aus dem Rohr gedrücktes Wasser', '被挤出管口的水', 'Water pushed out of the pipe'), vis: w('kipp') },
    l: { t: 'seg', label: L3('Letzter Ausbruch', '上一次喷发', 'Last eruption'), opts: [['kurz', L3('kurz (unter 3 min)', '短（不到 3 分钟）', 'short (under 3 min)')], ['lang', L3('lang (über 3 min)', '长（超过 3 分钟）', 'long (over 3 min)')]], vis: w('takt') }
  },
  see: s => (s.hide ? [] : [s.teil === 'siede' ? 't:' + s.t : s.teil === 'kipp' ? 'v:' + s.v : 'l:' + s.l]),
  ro(s) {
    if (s.teil === 'siede') return fill(L3('{t} m tief: Druck {p} bar, Wasser siedet erst bei {x} °C.', '{t} m 深：压强 {p} bar，水到 {x} °C 才沸腾。', '{t} m deep: pressure {p} bar, water only boils at {x} °C.'), { t: nz(s.t), p: nz(1 + s.t / 10, 1), x: nz(siede(s.t), 0) });
    if (s.teil === 'kipp') { const x = siede(20 - s.v); return fill(x > HEISS ? L3('Siedepunkt dort {x} °C, das Wasser hat 131 °C: Es siedet nicht.', '那里的沸点 {x} °C，水温 131 °C：不沸腾。', 'Boiling point there {x} °C, the water has 131 °C: it does not boil.') : L3('Siedepunkt dort nur noch {x} °C, das Wasser hat 131 °C: AUSBRUCH!', '那里的沸点只剩 {x} °C，水温 131 °C：喷发！', 'Boiling point there only {x} °C, the water has 131 °C: ERUPTION!'), { x: nz(x, 1) }); }
    return fill(L3('Danach wartet man typisch rund {m} Minuten.', '之后一般要等约 {m} 分钟。', 'After that one typically waits about {m} minutes.'), { m: WART[s.l] });
  },
  draw(s, g) {
    if (s.teil === 'takt') { ['kurz', 'lang'].forEach((q, i) => { const y = 34 + i * 60, da = q === s.l, L = WART[q] * 2; g.tx(20, y - 5, T(modell.ctl.l.opts[i][1]), 11, 'start', 'var(--text)', da ? 700 : 500); if (s.hide) { g.tx(36, y + 24, '?', 22, 'middle', COL.red, 700); return; } if (!da && !s.seen.includes('l:' + q)) return; g.rect(20, y + 4, L, 24, `fill:${da ? COL.blue : COL.grey};opacity:${da ? 1 : 0.5}`); g.tx(28 + L, y + 21, WART[q] + ' min', 12, 'start', 'var(--text)', 700); }); return; }
    const A = g.axes({ l: 40, r: 322, t: 14, b: 158, x0: 0, x1: 40, y0: 90, y1: 160, xs: [0, 10, 20, 30, 40], ys: [100, 120, 140, 160], xl: 'm', yl: '°C' });
    if (s.teil === 'siede') { [0, 10, 20, 30, 40].forEach(d => { if (!s.hide && (d === s.t || s.seen.includes('t:' + d))) A.dot(d, siede(d), d === s.t ? COL.red : COL.blue, d === s.t ? 5 : 4); }); if (s.hide) g.tx(A.X(s.t), 90, '?', 26, 'middle', COL.red, 700); return; }
    A.fn(siede, COL.blue, 2); A.seg(0, HEISS, 40, HEISS, `stroke:${COL.red};stroke-width:1.4;stroke-dasharray:5 4`); A.txt(27, HEISS, T(L3('Wasser: 131 °C', '水温：131 °C', 'water: 131 °C')), COL.red, 10, 'start', 0, 12); if (s.hide) { g.tx(A.X(8), 50, '?', 26, 'middle', COL.red, 700); return; } A.dot(20 - s.v, siede(20 - s.v), COL.gold, 5); A.txt(20 - s.v, siede(20 - s.v), nz(siede(20 - s.v), 1) + ' °C', 'var(--text)', 11, 'end', -6, -6);
  },
  build(s, k) {
    const Y0 = 0.9, M = s.teil === 'siede' ? 0.8 / 40 : 0.8 / 26; k.box(1.9, Y0, 0.5, 0x9a7450, 0, Y0 / 2, -0.28); k.box(1.9, 0.03, 0.5, 0xc9c2b0, 0, Y0 + 0.005, -0.28); for (let i = 0; i < 5; i++) k.box(1.9, 0.012, 0.01, 0x7c5b3c, 0, 0.12 + i * 0.16, -0.028);
    k.ball(0.24, k.mat(0xff6a1a, { emissive: 0xff4a08, emissiveIntensity: 0.6 }), 0, 0.03, -0.1); const voll = s.teil === 'takt' ? (s.hide ? 0 : s.l === 'kurz' ? 0.6 : 0.2) : 1, oben = s.teil === 'kipp' ? s.v * M : 0, unten = 0.08;
    k.box(0.14, Y0 - unten, 0.02, 0x2c2018, 0, (Y0 + unten) / 2, -0.03); const hh = (Y0 - unten) * voll - oben; if (hh > 0) k.box(0.1, hh, 0.03, 0x3f9bd8, 0, unten + hh / 2, -0.018);
    const sieht = !s.hide && (s.teil === 'takt' || (s.teil === 'kipp' && siede(20 - s.v) <= HEISS)), tr = [];
    if (s.teil === 'siede') { const y = Y0 - s.t * M; k.box(0.24, 0.014, 0.05, 0xc44832, 0, y, 0); k.label(V(0.36, y - 0.02, 0.04), s.hide ? '?' : nz(siede(s.t), 0) + ' °C'); k.label(V(-0.36, y - 0.02, 0.04), nz(s.t) + ' m'); }
    if (s.teil === 'kipp') { const y = Y0 - 20 * M; k.box(0.24, 0.014, 0.05, 0xc44832, 0, y, 0); k.label(V(0.38, y - 0.02, 0.04), '131 °C'); if (s.v > 0) for (let i = 0; i < s.v; i++) k.cyl(0.16 + i * 0.05, 0.012, k.glass(0x3f9bd8, 0.5), 0, Y0 + 0.03, -0.1); if (s.hide) k.label(V(0.3, 1.3, 0), '?'); }
    if (s.teil === 'takt') k.label(V(0.42, 1.15, 0.05), s.hide ? '? min' : WART[s.l] + ' min');
    if (sieht) for (let i = 0; i < 110; i++) { const o = k.ball(0.018 + 0.016 * zuf(i, 3), i % 3 ? 0xdff1fb : 0x9fd2ee, 0, 1, 0); tr.push({ o, p: zuf(i, 1), a: zuf(i, 2) * 6.283, q: zuf(i, 4) }); }
    const bl = s.teil === 'kipp' && !s.hide ? [...Array(sieht ? 26 : 5)].map((_, i) => ({ o: k.ball(0.012, 0xffffff, 0, 0.1, 0.005), p: zuf(i, 5), x: (zuf(i, 6) - 0.5) * 0.07 })) : []; return { tr, bl, t: 0, H: s.teil === 'takt' ? 0.42 : 0.6, top: Y0, unten, hoch: Math.max(0.1, hh) };
  },
  frame(s, dt, r) { r.t += Math.min(dt, 0.1); const an = 1; r.tr.forEach(p => { const u = (p.p + r.t * 0.75) % 1, h = r.H * (0.75 + 0.25 * p.q) * 4 * u * (1 - u), x = 0.2 * u * (0.3 + p.q); p.o.position.set(x * Math.cos(p.a), r.top + 0.02 + h * an, -0.1 + x * Math.sin(p.a) * 0.7); }); r.bl.forEach(b => { const u = (b.p + r.t * (r.tr.length ? 1.2 : 0.25)) % 1; b.o.position.set(b.x, r.unten + u * r.hoch * (r.tr.length ? 1 : 0.35), 0.005); }); void THREE; }
};
window.Sims = window.Sims || {};
window.Sims.geysir3d = makeSim({ modell });
