/* Population pyramid – lesson GM-C03, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'lesen' (four countries, share of each ten-year group in %, rounded) | 'zukunft' (simple model with 20-year groups)
   lesen:   land niger|brasilien|deutschland|japan                                        seen 'l:<land>'
   zukunft: kinder 1|2|3 per woman, jahr 0…80 step 20; volk(kinder, jahr) = five groups in millions, start 20/20/20/15/5     seen 'z:<kinder>:<jahr>'
            each step: children = kinder/2 · mean of the two youngest groups; 98 % reach 40–59, 90 % 60–79, 40 % 80+
   Registers window.Sims.pyramide3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const LAND = { niger: [L3('Niger', '尼日尔', 'Niger'), [34, 24, 16, 10, 7, 5, 3, 1, 0]], brasilien: [L3('Brasilien', '巴西', 'Brazil'), [14, 14, 15, 16, 14, 12, 8, 5, 2]], deutschland: [L3('Deutschland', '德国', 'Germany'), [9, 9, 12, 13, 12, 16, 13, 9, 7]], japan: [L3('Japan', '日本', 'Japan'), [7, 9, 10, 11, 14, 14, 12, 13, 10]] };
export function volk(ki, j) { let N = [20, 20, 20, 15, 5]; for (let t = 0; t < j; t += 20) N = [ki / 2 * (N[0] + N[1]) / 2, N[0], 0.98 * N[1], 0.9 * N[2], 0.4 * N[3]]; return N; }
export const summe = N => N.reduce((a, b) => a + b, 0); const w = x => s => s.teil === x, G9 = i => (i === 8 ? '80+' : `${i * 10}–${i * 10 + 9}`), G5 = i => (i === 4 ? '80+' : `${i * 20}–${i * 20 + 19}`);
const modell = {
  cam: [V(0.35, 1.25, 2.15), V(0.03, 0.42, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'lesen', land: 'niger', kinder: 2, jahr: 0 },
  ctl: {
    land: { t: 'seg', many: true, label: L3('Land', '国家', 'Country'), opts: Object.keys(LAND).map(x => [x, LAND[x][0]]), vis: w('lesen') },
    kinder: { t: 'seg', label: L3('Kinder pro Frau', '每位妇女生育', 'Children per woman'), opts: [1, 2, 3].map(x => [x, L3('' + x, '' + x, '' + x)]), vis: w('zukunft') },
    jahr: { t: 'sl', min: 0, max: 80, step: 20, fmt: v => fill(L3('nach {v} Jahren', '{v} 年后', 'after {v} years'), { v }), label: L3('Zeit', '时间', 'Time'), vis: w('zukunft') }
  },
  see: s => (s.hide ? [] : s.teil === 'lesen' ? ['l:' + s.land] : [`z:${s.kinder}:${s.jahr}`]),
  ro: s => { if (s.teil === 'lesen') { const a = LAND[s.land][1]; return fill(L3('unter 20: {j} % · ab 60: {a} %', '20 岁以下：{j} % · 60 岁以上：{a} %', 'under 20: {j} % · 60 and over: {a} %'), { j: a[0] + a[1], a: a[6] + a[7] + a[8] }); } const N = volk(s.kinder, s.jahr); return fill(L3('{n} Millionen Menschen · ab 60: {a} %', '{n} 万人 · 60 岁以上：{a} %', '{n} million people · 60 and over: {a} %'), { n: window.CC.I18N.lang === 'zh' ? sg(Math.round(summe(N)) * 100) : sg(summe(N)), a: sg((N[3] + N[4]) / summe(N) * 100) }); },
  draw(s, g) {
    if (s.teil === 'lesen') { const a = LAND[s.land][1]; g.tx(170, 14, T(LAND[s.land][0]) + T(L3(': Anteil in %', '：所占百分比', ': share in %')), 9.5, 'middle', 'var(--text)', 700); a.forEach((v, i) => { const y = 150 - i * 15.5; g.tx(40, y + 9, G9(i), 8.5, 'end'); if (s.hide) return; g.rect(48, y, v * 7.2, 12, `fill:${i < 2 ? COL.green : i > 5 ? COL.violet : COL.blue}`); g.tx(53 + v * 7.2, y + 10, v + ' %', 8.5, 'start', 'var(--text)', 700); }); if (s.hide) g.tx(170, 90, '?', 24); return; }
    const A = g.axes({ x0: 0, x1: 80, y0: 0, y1: 200, xs: [20, 40, 60, 80], ys: [0, 50, 100, 150, 200], xl: '', l: 40, t: 28, b: 148 }), C = { 1: COL.red, 2: COL.blue, 3: COL.green }; g.tx(180, 14, T(L3('Einwohner in Millionen', '人口（百万）', 'Population in millions')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 170, T(L3('Jahre', '年', 'years')), 9, 'end'); if (s.hide) return; [1, 2, 3].forEach((q, i) => g.tx(52 + i * 90, 38, fill(q === 1 ? L3('1 Kind', '1 个孩子', '1 child') : L3('{q} Kinder', '{q} 个孩子', '{q} children'), { q }), 8.5, 'start', C[q], 700)); s.seen.filter(x => x[0] === 'z').forEach(x => { const [, q, j] = x.split(':'); A.dot(+j, summe(volk(+q, +j)), C[q], 4); });
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.75 }, o)), L = s.teil === 'lesen', A = L ? LAND[s.land][1] : volk(s.kinder, s.hide ? 0 : s.jahr), n = A.length, d = L ? 0.092 : 0.165, f = L ? 0.024 : 0.013, y0 = 0.05; k.box(1.75, 0.03, 0.5, m(0x7a6a55), 0, 0.015, 0);
    if (!(L && s.hide)) A.forEach((v, i) => { const b = Math.max(0.004, v * f), y = y0 + (i + 0.5) * d, alt = i / (n - 1), c1 = new THREE.Color(0x4f9fd0).lerp(new THREE.Color(0x27466e), alt), c2 = new THREE.Color(0xeaa05a).lerp(new THREE.Color(0x9a3f45), alt); k.box(b, d * 0.86, 0.3, m(c1), -0.012 - b / 2, y, 0); k.box(b, d * 0.86, 0.3, m(c2), 0.012 + b / 2, y, 0); if (L && v) { const z = Math.max(1, Math.round(v / 2)); for (let j = 0; j < z; j++) [-1, 1].forEach(q => { const x = q * (0.03 + j * 0.048); if (Math.abs(x) < b) { k.cyl(0.009, 0.034, 0xf4efe2, x, y - 0.012, 0.166); k.ball(0.01, 0xf4efe2, x, y + 0.016, 0.166); } }); } });
    A.forEach((v, i) => { if (L ? i % 2 === 0 : true) k.label(V(0.95, y0 + (i + 0.5) * d, 0), (L ? G9 : G5)(i)); }); k.label(V(-0.6, y0 + n * d + 0.03, 0), T(L3('Männer', '男', 'men'))); k.label(V(0.6, y0 + n * d + 0.03, 0), T(L3('Frauen', '女', 'women'))); if (L && s.hide) k.label(V(0, 0.45, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.pyramide3d = makeSim({ modell });
