/* The extremal principle – lesson MK-B31, built on mathe/idee/sims/kit3d.js (ES module).
   feld 0 | 1 (two sets of five wells and five houses, no three on a line), v = permutation (well i is joined to house v[i]), akt (chosen pipe or -1), art '' | 'kurz' | 'lang' (effect of the last exchange)
   Tap two pipes: they exchange their houses.
   seen 'kr:<n>' crossings · 'kurz' | 'lang' · 'min' (shortest of all 120 connections) · 'frei' (no crossing, but not the shortest). Registers window.Sims.extrem3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../idee/sims/kit3d.js';
export const FELD = [{ R: [[1, 1], [2, 5.4], [4.6, 0.6], [6.2, 5.8], [8.8, 2.2]], B: [[0.8, 3.6], [3.4, 3], [5.4, 3.4], [7.4, 0.8], [9.2, 5]] }, { R: [[0.8, 5.6], [2.6, 1], [4.4, 4.6], [6.8, 2.6], [9, 0.8]], B: [[1, 2.6], [3.6, 6], [5.2, 1.2], [7.2, 5.4], [9.2, 3.8]] }];
const ab = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), kreuz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), sch = (a, b, c, d) => kreuz(a, b, c) * kreuz(a, b, d) < 0 && kreuz(c, d, a) * kreuz(c, d, b) < 0;
const len = (f, v) => v.reduce((n, j, i) => n + ab(FELD[f].R[i], FELD[f].B[j]), 0);
const kr = (f, v) => { const o = []; for (let i = 0; i < 5; i++) for (let j = 0; j < i; j++) if (sch(FELD[f].R[i], FELD[f].B[v[i]], FELD[f].R[j], FELD[f].B[v[j]])) o.push([j, i]); return o; };
const perm = a => (a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]))), MIN = [0, 1].map(f => Math.min(...perm([0, 1, 2, 3, 4]).map(v => len(f, v))));
const nimm = i => s => { if (s.akt < 0) { s.akt = i; return; } if (s.akt === i) { s.akt = -1; return; } const v = s.v.slice(); [v[i], v[s.akt]] = [v[s.akt], v[i]]; s.art = len(s.feld, v) < len(s.feld, s.v) ? 'kurz' : 'lang'; s.v = v; s.akt = -1; };
const modell = {
  cam: [V(0.05, 1.7, 1.55), V(0.1, 0.06, 0.03)], schem: L3('Plan: Brunnen blau, Häuser rot', '平面图：蓝色是水井，红色是房子', 'Plan: wells blue, houses red'), hint: L3('Zwei Rohre antippen: Häuser tauschen', '点两根管子：交换房子', 'Tap two pipes: exchange the houses'),
  init: { feld: 0, v: [2, 4, 0, 1, 3], anf: [2, 4, 0, 1, 3], akt: -1, art: '' }, act: { neu(s) { s.v = s.anf.slice(); s.akt = -1; s.art = ''; } }, ready(s) { s.v = s.anf.slice(); s.akt = -1; s.art = ''; },
  ctl: { neu: { t: 'btn', label: L3('von vorn', '重新开始', 'start again') } },
  see(s) { if (s.hide) return []; const c = kr(s.feld, s.v).length, m = len(s.feld, s.v) < MIN[s.feld] + 1e-6; return ['kr:' + c, s.art, m && 'min', !c && !m && 'frei'].filter(Boolean); },
  ro(s) { const c = kr(s.feld, s.v).length, l = len(s.feld, s.v); return fill(L3('Gesamtlänge {l} m · Kreuzungen: {c}', '总长 {l} m · 交叉：{c}', 'total length {l} m · crossings: {c}'), { l: nz(l * 10, 0), c }) + (s.art ? ' · ' + T(s.art === 'kurz' ? L3('der Tausch hat es kürzer gemacht', '交换后变短了', 'the exchange made it shorter') : L3('der Tausch hat es länger gemacht', '交换后变长了', 'the exchange made it longer')) : ''); },
  draw(s, g) {
    const F = FELD[s.feld], X = ([x, y]) => [14 + x * 26, 14 + y * 24], k = s.hide ? [] : kr(s.feld, s.v).flat();
    s.v.forEach((j, i) => { const a = X(F.R[i]), b = X(F.B[j]); g.line(...a, ...b, `stroke:${i === s.akt ? COL.gold : k.includes(i) ? COL.red : COL.green};stroke-width:${i === s.akt ? 5 : 3}`); g.tap(g.line(...a, ...b, 'stroke:transparent;stroke-width:14'), nimm(i), `${i + 1}`); });
    F.R.forEach(p => g.dot(...X(p), COL.blue, 6)); F.B.forEach(p => { const [x, y] = X(p); g.rect(x - 6, y - 6, 12, 12, `fill:${COL.red}`); }); if (s.hide) return;
    const l = len(s.feld, s.v), h = v => v * 4.4; g.rect(292, 168 - h(l), 22, h(l), `fill:${COL.gold}`); g.line(286, 168 - h(MIN[s.feld]), 320, 168 - h(MIN[s.feld]), 'stroke:var(--text);stroke-width:1.5;stroke-dasharray:4 3'); g.tx(303, 163 - h(l), nz(l * 10, 0), 10, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    const F = FELD[s.feld], q = 0.19, X = ([x, y], h = 0.1) => V((x - 5) * q, h, (y - 3.3) * q), c = s.hide ? [] : kr(s.feld, s.v).flat(); k.box(2.1, 0.04, 1.4, 0xa9bd8e, 0, 0, 0);
    s.v.forEach((j, i) => k.tap(k.rod(X(F.R[i]), X(F.B[j]), i === s.akt ? 0.03 : 0.02, i === s.akt ? 0xf2c230 : c.includes(i) ? 0xd0664e : 0x2e8a6e), nimm(i)));
    F.R.forEach(p => { const o = X(p); k.cyl(0.065, 0.1, 0x8a8f94, o.x, 0.07, o.z); k.cyl(0.05, 0.012, 0x4f8fd0, o.x, 0.121, o.z); }); F.B.forEach(p => { const o = X(p); k.box(0.12, 0.12, 0.12, 0xf0e9dc, o.x, 0.08, o.z); const d = k.cyl(0.1, 0.08, 0xc44832, o.x, 0.18, o.z, 4); d.geometry.dispose(); d.geometry = new (d.geometry.constructor)(0.002, 0.1, 0.08, 4); d.rotation.y = Math.PI / 4; });
    if (!s.hide) { const l = len(s.feld, s.v) * 0.012, m = MIN[s.feld] * 0.012; k.box(0.11, l, 0.11, 0xe0b040, 1.0, l / 2, -0.14); k.box(0.17, 0.008, 0.17, 0x22262b, 1.0, m, -0.14); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.extrem3d = makeSim({ modell });
