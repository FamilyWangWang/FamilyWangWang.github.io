/* Cyclone vacuum cleaner – lesson TG-B02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'korn' (d 1 | 3 | 10 | 30 | 100 µm; v 'langsam' | 'schnell') | 'bau' (bau 'einer' one large cyclone | 'viele' small ones; dust of 3 µm)
   seen 'k:<v>:<d>' · 'b:<bau>'      numbers from technik/shared/geraete.js
   Registers window.Sims.zyklon3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein, pfeil } from '../../shared/teile.js';
import * as G from '../../shared/geraete.js';
const w = x => s => s.teil === x, uhr = { t: 0 }, D = [1, 3, 10, 30, 100], ff = x => nz(x > 1000 ? Math.round(x / 100) * 100 : x, 0), pr = x => `${nz(Math.round(x * 100), 0)} %`, v = s => G.ZYKLON[s.v], ant = s => (s.teil === 'korn' ? G.gefangen(s.d, 14, v(s)) : G.gefangen(3, s.bau === 'einer' ? 14 : 2, 20));
const modell = {
  cam: [V(0.55, 0.95, 1.95), V(0, 0.52, 0)], schem: s => (s.teil === 'korn' ? L3('Wie viel im Behälter landet', '有多少落进集尘桶', 'How much ends up in the bin') : L3('Feiner Staub, 3 µm', '3 µm 的细尘', 'Fine dust, 3 µm')),
  init: { teil: 'korn', d: 100, v: 'langsam', bau: 'einer' },
  ctl: { d: { t: 'seg', many: true, label: L3('Korngröße', '颗粒大小', 'Grain size'), opts: D.map(d => [d, `${d} µm`]), vis: w('korn') }, v: { t: 'seg', label: L3('Luft', '气流', 'Air'), opts: [['langsam', '10 m/s'], ['schnell', '20 m/s']], vis: w('korn') }, bau: { t: 'seg', label: L3('Bauart', '结构', 'Design'), opts: [['einer', L3('ein großer Wirbel (14 cm)', '一个大旋风（14 cm）', 'one large cyclone (14 cm)')], ['viele', L3('viele kleine (2 cm)', '许多小旋风（2 cm）', 'many small ones (2 cm)')]], vis: w('bau') } },
  see: s => (s.hide ? [] : [s.teil === 'korn' ? `k:${s.v}:${s.d}` : 'b:' + s.bau]),
  ro: s => (s.teil === 'korn' ? fill(L3('Im Behälter: {p} · Fliehkraft an der Wand: das {g}-Fache des Gewichts', '落进桶里：{p} · 壁上的离心力：重力的 {g} 倍', 'In the bin: {p} · centrifugal force at the wall: {g} times the weight'), { p: pr(ant(s)), g: ff(G.fliehkraft(14, v(s))) }) : fill(L3('Im Behälter: {p} · Fliehkraft: das {g}-Fache des Gewichts', '落进桶里：{p} · 离心力：重力的 {g} 倍', 'In the bin: {p} · centrifugal force: {g} times the weight'), { p: pr(ant(s)), g: ff(G.fliehkraft(s.bau === 'einer' ? 14 : 2, 20)) })),
  draw(s, g) {
    const bar = (y, n, x, c, an) => { g.tx(96, y + 12, n, 10, 'end', 'var(--text)', an ? 700 : 500); g.rect(104, y, 190, 16, 'fill:none;stroke:var(--line)'); if (x === null) { g.tx(199, y + 12, '?', 11, 'middle', COL.red, 700); return; } g.rect(104, y, 190 * x, 16, `fill:${c};fill-opacity:${an ? 1 : 0.45}`); g.tx(300, y + 12, pr(x), 10, 'start', 'var(--text)', 700); };
    if (s.teil === 'korn') D.forEach((d, i) => { const da = s.seen.includes(`k:${s.v}:${d}`); if (da || s.d === d) bar(18 + i * 30, `${d} µm`, s.hide && s.d === d ? null : G.gefangen(d, 14, v(s)), COL.blue, s.d === d); else g.tx(96, 30 + i * 30, `${d} µm`, 10, 'end'); });
    else [['einer', L3('ein großer', '一个大的', 'one large'), 14], ['viele', L3('viele kleine', '许多小的', 'many small'), 2]].forEach(([b, n, q], i) => { if (s.seen.includes('b:' + b) || s.bau === b) bar(50 + i * 44, T(n), s.hide && s.bau === b ? null : G.gefangen(3, q, 20), i ? COL.green : COL.blue, s.bau === b); });
  },
  build(s, k) {
    uhr.t = 0; const viele = s.teil === 'bau' && s.bau === 'viele', P = []; k.box(1.1, 0.02, 0.8, 0x8b9198, 0, 0.01, 0);
    const zyk = (x, z, R, y0, h, n, big) => { k.add(new THREE.CylinderGeometry(R, R, h * 0.4, 40, 1, true), k.glass(0x9fc6dd, 0.28), x, y0 + h * 0.8, z); k.add(new THREE.CylinderGeometry(R, R * 0.32, h * 0.6, 40, 1, true), k.glass(0x9fc6dd, 0.28), x, y0 + h * 0.3, z); k.add(new THREE.CylinderGeometry(R * 0.4, R * 0.4, h * 0.42, 28, 1, true), k.mat(0x5b6670, { side: THREE.DoubleSide }), x, y0 + h * 0.92, z); if (big) k.box(0.34, h * 0.13, R * 0.42, 0x5b6670, x - 0.2, y0 + h * 0.9, z + R * 0.78);
      for (let i = 0; i < n; i++) { const o = k.ball(s.teil === 'korn' ? 0.006 + 0.0045 * Math.log10(s.d) + 0.003 : 0.007, 0x7a5a36, 0, 0, 0); P.push({ o, x, z, R, y0, h, a: i * 1.6, p: i / n, in: !s.hide && (i * 0.618034) % 1 < ant(s) }); } };
    if (viele) { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; zyk(0.24 * Math.cos(a), 0.24 * Math.sin(a), 0.075, 0.3, 0.42, 5, false); } k.add(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 48), k.glass(0x6d757d, 0.5), 0, 0.71, 0); } else zyk(0, 0, 0.26, 0.28, 0.72, 34, true);
    k.add(new THREE.CylinderGeometry(0.3, 0.3, 0.24, 48, 1, true), k.glass(0xb9c4cc, 0.3), 0, 0.15, 0); k.cyl(0.29, 0.02, 0x6d757d, 0, 0.03, 0, 48); if (!s.hide) { const h = 0.015 + 0.09 * ant(s); k.cyl(0.27, h, 0x8a6a44, 0, 0.04 + h / 2, 0, 40); } k.label(V(0.36, 0.16, 0.1), s.hide ? '?' : pr(ant(s)));
    k.arrow(V(0, 1.0, 0), V(0, 1.18, 0), 0.012, 0x3f7fc8); k.label(V(0.05, 1.2, 0), T(L3('saubere Luft', '干净的空气', 'clean air'))); return P;
  },
  frame(s, dt, P) { uhr.t += Math.min(dt, 0.05); const tempo = (s.teil === 'korn' && s.v === 'langsam' ? 0.22 : 0.36); P.forEach(q => { const u = (uhr.t * tempo + q.p) % 1, a = q.a + u * 26; let r, y; if (s.hide || q.in || u < 0.55) { const f = Math.min(1, u / 0.85); y = q.y0 + q.h * (0.92 - 0.9 * f); const wand = y > q.y0 + q.h * 0.6 ? q.R : q.R * (0.32 + 0.68 * (y - q.y0) / (q.h * 0.6)); r = wand * 0.93; if (u > 0.85) { r *= 1 - (u - 0.85) * 3; y = q.y0 - (u - 0.85) * 0.9; } } else { const f = (u - 0.55) / 0.45, y1 = q.y0 + q.h * (0.92 - 0.9 * 0.55 / 0.85); y = y1 + (q.y0 + q.h * 1.2 - y1) * f; r = q.R * 0.28 * (1 - 0.3 * f); } q.o.position.set(q.x + r * Math.cos(a), y, q.z + r * Math.sin(a)); }); }
};
window.Sims = window.Sims || {};
window.Sims.zyklon3d = makeSim({ modell });
