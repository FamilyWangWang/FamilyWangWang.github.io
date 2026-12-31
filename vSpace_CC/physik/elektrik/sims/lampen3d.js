/* Mixed lamps in series and parallel – lesson E-C18, built on mathe/idee/sims/kit3d.js (ES module).
   lamps with constant resistance (model): S strong 6 V / 3 W = 12 Ω, W weak 6 V / 1 W = 36 Ω.
   keys teil 'zwei' (art 'par' | 'reihe', source 6 V, one S and one W) | 'gruppe' (n 1…4 W lamps in parallel, in series with one W lamp, 9 V) | 'vier' (plan 'alle' | 'gemischt' | 'gleich' | 'kette', two S and two W, 12 V)
   seen 'a:<art>' · 'n:<n>' · 'p:<plan>'. Registers window.Sims.lampen3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { misch } from '../../../shared/labor3.js';
const R = { S: 12, W: 36 }, PN = { S: 3, W: 1 }, UN = 6, FARBE = { S: 0xb0472f, W: 0x2f6fae }, SVG = { S: COL.red, W: COL.blue };
const N = { S: L3('stark (3 W)', '强灯（3 W）', 'strong (3 W)'), W: L3('schwach (1 W)', '弱灯（1 W）', 'weak (1 W)') }, NK = { S: L3('stark', '强', 'strong'), W: L3('schwach', '弱', 'weak') };
const PLAN = { alle: [['S'], ['S'], ['W'], ['W']], gemischt: [['S', 'W'], ['S', 'W']], gleich: [['S', 'S'], ['W', 'W']], kette: [['S', 'S', 'W', 'W']] };
const PL = { alle: L3('alle vier parallel', '四只全部并联', 'all four in parallel'), gemischt: L3('zwei Zweige: je stark + schwach', '两条支路：每条一强一弱', 'two branches: strong + weak each'), gleich: L3('zwei Zweige: gleiche zusammen', '两条支路：相同的串在一起', 'two branches: equal ones together'), kette: L3('alle vier in Reihe', '四只全部串联', 'all four in series') };
const w = x => s => s.teil === x;
/** branches [[kind, …], …] at the voltage u → the same shape with { a kind, u volts, p watts } */
const netz = (z, u) => z.map(b => { const i = u / b.reduce((q, a) => q + R[a], 0); return b.map(a => ({ a, u: i * R[a], p: i * i * R[a] })); });
const zwei = s => netz(s.art === 'par' ? [['S'], ['W']] : [['S', 'W']], 6);
const gruppe = n => { const u1 = 9 * n / (n + 1), u2 = 9 - u1; return { eins: { a: 'W', u: u1, p: u1 * u1 / 36 }, viele: { a: 'W', u: u2, p: u2 * u2 / 36 } }; };
const vier = s => netz(PLAN[s.plan], 12), voll = l => Math.abs(l.u - UN) < 0.01, zuviel = l => l.u > UN + 0.01;
/** one lamp: q brightness 0…1 (null = unknown) */
function lampe(k, x, z, l, q, text) {
  k.cyl(0.085, 0.05, 0x3b4248, x, 0.03, z, 24); k.cyl(0.05, 0.09, FARBE[l.a], x, 0.1, z, 20); const h = q === null ? 0 : q;
  k.ball(0.045, k.mat(misch(0x4a4338, 0xffdf7a, h), { emissive: misch(0x000000, 0xffc93c, h), emissiveIntensity: 0.9 }), x, 0.215, z); k.ball(0.09, k.glass(misch(0xcfe6ee, 0xffe9a0, h), 0.3), x, 0.215, z);
  if (h > 0.05) k.ball(0.11 + 0.09 * h, k.glass(0xffd95a, 0.05 + 0.2 * h), x, 0.215, z); if (text) k.label(V(x, 0.36, z), text);
}
const CU = 0xb87333, draht = (k, a, b) => k.rod(V(a[0], 0.03, a[1]), V(b[0], 0.03, b[1]), 0.012, CU);
function brett(k, u) { k.box(2.1, 0.03, 1.5, 0xe6dfd0, 0, -0.015, -0.05); k.rod(V(-0.2, 0.09, 0.5), V(0.14, 0.09, 0.5), 0.075, 0x33414a); k.rod(V(0.14, 0.09, 0.5), V(0.2, 0.09, 0.5), 0.075, 0xc9973a); k.rod(V(0.2, 0.09, 0.5), V(0.225, 0.09, 0.5), 0.025, 0xb9c6cc); k.label(V(0, 0.2, 0.5), u + ' V'); draht(k, [-0.85, 0.5], [-0.2, 0.5]); draht(k, [0.2, 0.5], [0.85, 0.5]); }
const modell = {
  cam: [V(0.35, 1.75, 2.15), V(0, 0.08, -0.08)], schem: s => ({ zwei: L3('Leistung der Lämpchen', '两只灯的功率', 'Power of the lamps'), gruppe: L3('Leistung jedes Lämpchens', '每只灯的功率', 'Power of each lamp'), vier: L3('Spannung an jedem Lämpchen', '每只灯两端的电压', 'Voltage across each lamp') })[s.teil],
  init: { teil: 'zwei', art: 'par', n: 1, plan: 'alle' },
  ctl: { art: { t: 'seg', label: L3('Schaltung', '接法', 'Circuit'), opts: [['par', L3('parallel', '并联', 'parallel')], ['reihe', L3('in Reihe', '串联', 'in series')]], vis: w('zwei') }, n: { t: 'sl', min: 1, max: 4, step: 1, fmt: v => nz(v), label: L3('Lämpchen in der Gruppe', '并联组里的灯数', 'Lamps in the group'), vis: w('gruppe') }, plan: { t: 'seg', many: true, label: L3('Bauplan', '方案', 'Plan'), opts: Object.entries(PL), vis: w('vier') } },
  see: s => (s.hide ? [] : [s.teil === 'zwei' ? 'a:' + s.art : s.teil === 'gruppe' ? 'n:' + s.n : 'p:' + s.plan]),
  ro(s) {
    if (s.teil === 'zwei') { const l = zwei(s).flat(); return fill(L3('Stark: {a} V, {b} W. Schwach: {c} V, {d} W.', '强灯：{a} V，{b} W。弱灯：{c} V，{d} W。', 'Strong: {a} V, {b} W. Weak: {c} V, {d} W.'), { a: nz(l[0].u, 1), b: nz(l[0].p, 2), c: nz(l[1].u, 1), d: nz(l[1].p, 2) }); }
    if (s.teil === 'gruppe') { const g = gruppe(s.n); return fill(L3('Einzelnes Lämpchen: {a} V, {b} W. In der Gruppe: je {c} V, {d} W. {t}', '单独的灯：{a} V，{b} W。组里每只：{c} V，{d} W。{t}', 'Single lamp: {a} V, {b} W. In the group: {c} V, {d} W each. {t}'), { a: nz(g.eins.u, 1), b: nz(g.eins.p, 2), c: nz(g.viele.u, 1), d: nz(g.viele.p, 2), t: T(voll(g.eins) ? L3('Das einzelne läuft genau richtig.', '单独的那只正好正常发光。', 'The single one runs exactly right.') : zuviel(g.eins) ? L3('Das einzelne bekommt zu viel!', '单独的那只超负荷了！', 'The single one gets too much!') : L3('Das einzelne ist noch zu dunkel.', '单独的那只还太暗。', 'The single one is still too dim.')) }); }
    const l = vier(s).flat(), a = l.filter(voll).length, b = l.filter(zuviel).length; return fill(L3('Richtig versorgt: {a} von 4. Zu viel Spannung: {b}. Zu wenig: {c}.', '供电正合适：4 只中的 {a} 只。电压过高：{b} 只。过低：{c} 只。', 'Supplied correctly: {a} of 4. Too much voltage: {b}. Too little: {c}.'), { a, b, c: 4 - a - b });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    const volt = s.teil === 'vier', G = s.teil === 'gruppe' ? gruppe(s.n) : null, l = s.teil === 'zwei' ? zwei(s).flat() : volt ? vier(s).flat() : [G.eins, ...Array(s.n).fill(G.viele)], max = volt ? 13 : s.teil === 'zwei' ? 3.3 : 1.6, soll = volt ? 6 : s.teil === 'gruppe' ? 1 : null, b = 270 / l.length, y = v => 138 - 112 * v / max;
    g.line(34, 138, 334, 138, 'stroke:var(--text);stroke-width:1.4'); if (soll) { g.line(34, y(soll), 334, y(soll), `stroke:${COL.green};stroke-width:1.8;stroke-dasharray:6 3`); g.tx(30, y(soll) + 4, soll + (volt ? ' V' : ' W'), 11, 'end', COL.green, 700); }
    l.forEach((q, i) => { const x = 52 + b * (i + 0.5), v = volt ? q.u : q.p, h = Math.min(46, b * 0.6), over = s.teil !== 'zwei' && zuviel(q); g.rect(x - h / 2, y(v), h, 138 - y(v), `fill:${SVG[q.a]};opacity:${over ? 1 : 0.8}`); g.tx(x, y(v) - 6, nz(v, volt ? 1 : 2) + (volt ? ' V' : ' W'), 11.5, 'middle', over ? COL.red : 'var(--text)', 700); g.tx(x, 155, T(s.teil === 'gruppe' ? (i ? L3('Gruppe', '并联组', 'group') : L3('einzeln', '单独', 'single')) : NK[q.a]), 10.5, 'middle', 'var(--text)', 600); });
  },
  build(s, k) {
    const hell = (l, pm) => (s.hide ? null : Math.min(1, Math.sqrt(l.p / pm)));
    if (s.teil === 'gruppe') {
      brett(k, 9); const g = gruppe(s.n), z0 = -0.12, zs = [[0], [-0.17, 0.17], [-0.32, 0, 0.32], [-0.45, -0.15, 0.15, 0.45]][s.n - 1].map(q => z0 + q * 0.92); draht(k, [-0.85, 0.5], [-0.85, z0]); draht(k, [0.85, 0.5], [0.85, zs[0]]); draht(k, [-0.85, z0], [0, z0]); if (s.n > 1) { draht(k, [0, zs[0]], [0, zs[s.n - 1]]); draht(k, [0.62, zs[0]], [0.62, zs[s.n - 1]]); } zs.forEach((z, i) => { draht(k, [0, z], [0.62, z]); lampe(k, s.n > 1 ? (i % 2 ? 0.46 : 0.16) : 0.31, z, g.viele, hell(g.viele, 1.3)); }); draht(k, [0.62, zs[0]], [0.85, zs[0]]);
      lampe(k, -0.45, z0, g.eins, hell(g.eins, 1.3), s.hide ? '?' : nz(g.eins.p, 2) + ' W'); k.label(V(s.n > 1 ? 0.16 : 0.31, 0.4, zs[0]), s.hide ? '?' : (s.n > 1 ? T(L3('je ', '每只 ', 'each ')) : '') + nz(g.viele.p, 2) + ' W'); return;
    }
    const z2 = s.teil === 'zwei', z = z2 ? zwei(s) : vier(s); brett(k, z2 ? 6 : 12); const zs = z.map((_, i) => (z.length > 2 ? 0.2 - i * 0.27 : z.length > 1 ? 0.12 - i * 0.42 : -0.12)), e = zs[zs.length - 1]; draht(k, [-0.85, 0.5], [-0.85, e]); draht(k, [0.85, 0.5], [0.85, e]);
    z.forEach((b, i) => { draht(k, [-0.85, zs[i]], [0.85, zs[i]]); b.forEach((l, j) => lampe(k, -0.85 + 1.7 * (j + 0.5) / b.length + (b.length < 2 ? (i % 2 ? 0.34 : -0.34) : 0), zs[i], l, hell(l, z2 ? 3 : 3 * PN[l.a]), z2 ? T(N[l.a]) : s.hide ? T(NK[l.a]) : nz(l.u, 1) + ' V')); });
    if (s.hide && !z2) k.label(V(0, 0.55, -0.12), '?');
  }
};
window.Sims = window.Sims || {};
window.Sims.lampen3d = makeSim({ modell });
